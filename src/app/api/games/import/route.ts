import connectMongoDB from "../../../../../config/mongodb";
import Game from "../../../../../models/gameSchema";
import { requireAdmin } from "@/lib/require-admin";
import { XMLParser } from "fast-xml-parser";
import { NextResponse } from "next/server";

type XmlValue = string | number | { value?: string | number; type?: string };

type BggItem = {
  id?: string | number;
  name?: XmlValue | XmlValue[];
  minplayers?: XmlValue;
  maxplayers?: XmlValue;
  playingtime?: XmlValue;
  yearpublished?: XmlValue;
  image?: string;
  statistics?: {
    ratings?: {
      average?: XmlValue;
      averageweight?: XmlValue;
    };
  };
};

type BggResponse = {
  items?: {
    item?: BggItem | BggItem[];
  };
};

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "",
});

function getValue(value: XmlValue | undefined): string | undefined {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  if (value && value.value !== undefined) {
    return String(value.value);
  }

  return undefined;
}

function getNumber(value: XmlValue | undefined): number {
  const parsed = Number(getValue(value));
  return Number.isFinite(parsed) ? parsed : 0;
}

function isGameId(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0;
}

function getPrimaryName(name: BggItem["name"]): string | undefined {
  const names = name === undefined ? [] : Array.isArray(name) ? name : [name];
  const primaryName = names.find(
    (candidate) =>
      typeof candidate === "object" &&
      candidate !== null &&
      candidate.type === "primary"
  );
  const value = getValue(primaryName ?? names[0]);
  return value?.trim() || undefined;
}

export async function POST(request: Request) {
  const authError = await requireAdmin();
  if (authError) return authError;

  const submittedToken = request.headers
    .get("authorization")
    ?.match(/^Bearer\s+(.+)$/i)?.[1]
    ?.trim();
  const apiToken = process.env.BGG_API_TOKEN;
  if (!apiToken) {
    return NextResponse.json(
      { error: "BGG_API_TOKEN is not configured on the server." },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const submittedIds =
    typeof body === "object" && body !== null && "ids" in body
      ? body.ids
      : undefined;
  if (
    !Array.isArray(submittedIds) ||
    submittedIds.length === 0 ||
    submittedIds.some((id) => !isGameId(id))
  ) {
    return NextResponse.json(
      { error: "Provide a non-empty array of positive integer game IDs." },
      { status: 400 }
    );
  }

  const ids = [...new Set(submittedIds.filter(isGameId))];
  if (ids.length > 20) {
    return NextResponse.json(
      { error: "Each import request can contain at most 20 game IDs." },
      { status: 400 }
    );
  }

  const url = new URL("https://boardgamegeek.com/xmlapi2/thing");
  url.searchParams.set("type", "boardgame");
  url.searchParams.set("stats", "1");
  url.searchParams.set("id", ids.join(","));

  let response: Response;
  try {
    response = await fetch(url, {
      headers: { Authorization: `Bearer ${apiToken}` },
      cache: "no-store",
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown network error.";
    return NextResponse.json(
      { error: `Could not reach BoardGameGeek: ${message}` },
      { status: 502 }
    );
  }

  if (response.status === 202) {
    return NextResponse.json(
      { error: "BoardGameGeek queued the request.", retryAfterSeconds: 10 },
      { status: 202, headers: { "Retry-After": "10" } }
    );
  }

  if (!response.ok) {
    return NextResponse.json(
      { error: `BoardGameGeek returned HTTP ${response.status}.` },
      { status: 502 }
    );
  }

  let items: BggItem[];
  try {
    const parsed = parser.parse(await response.text()) as BggResponse;
    const returnedItems = parsed.items?.item;
    items = returnedItems
      ? Array.isArray(returnedItems)
        ? returnedItems
        : [returnedItems]
      : [];
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid XML response.";
    return NextResponse.json(
      { error: `Could not parse BoardGameGeek response: ${message}` },
      { status: 502 }
    );
  }

  const games = items.flatMap((item) => {
    const BGGID = Number(item.id);
    const name = getPrimaryName(item.name);
    if (!Number.isSafeInteger(BGGID) || !name) return [];

    return [{
      BGGID,
      name,
      minNumOfPlayers: getNumber(item.minplayers),
      maxNumOfPlayers: getNumber(item.maxplayers),
      playingTime: getNumber(item.playingtime),
      releaseYear: getNumber(item.yearpublished),
      rating: getNumber(item.statistics?.ratings?.average),
      weight: getNumber(item.statistics?.ratings?.averageweight),
      image: item.image?.trim() ?? "",
    }];
  });

  if (games.length === 0) {
    return NextResponse.json(
      { error: "BoardGameGeek returned no usable games for this batch.", missingIds: ids },
      { status: 422 }
    );
  }

  try {
    await connectMongoDB();
    await Game.bulkWrite(
      games.map((game) => ({
        updateOne: {
          filter: { BGGID: game.BGGID },
          update: { $set: game },
          upsert: true,
        },
      }))
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown database error.";
    return NextResponse.json(
      { error: `Could not save imported games: ${message}` },
      { status: 500 }
    );
  }

  const returnedIds = new Set(games.map((game) => game.BGGID));
  return NextResponse.json({
    savedCount: games.length,
    missingIds: ids.filter((id) => !returnedIds.has(id)),
  });
}
