"use client";
import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";

interface Game {
  id: string;
  name: string;
  lastPlayed: string;
  image: string;
  submittedBy: string;
}

interface GameRecord {
  name: string;
  image?: string;
}

interface PlayLog {
  _id?: string;
  game: string;
  playedAt?: string;
  createdAt?: string;
  imageURL?: string;
  userId?: string;
}

function getPlayLogTimes(log: PlayLog): number {
  const createdAt = Date.parse(log.createdAt ?? "");
  if (Number.isFinite(createdAt)) {
    return createdAt;
  }

  const playedAt = Date.parse(log.playedAt ?? "");
  return Number.isFinite(playedAt) ? playedAt : 0;
}

async function getGamesRecent(): Promise<Game[]> {
  const [logsResponse, gamesResponse] = await Promise.all([
    fetch("/api/play-logs", { method: "GET" }),
    fetch("/api/games", { method: "GET" }),
  ]);
  const logsData = await logsResponse.json();
  const gamesData = await gamesResponse.json();

  if (!logsResponse.ok) {
    throw new Error(logsData.error);
  }
  if (!gamesResponse.ok) {
    throw new Error(gamesData.error);
  }

  const playLogs: PlayLog[] = logsData.activityLogs;
  const gameRecords: GameRecord[] = gamesData.games;

  return [...playLogs]
    .sort((a, b) => getPlayLogTimes(b) - getPlayLogTimes(a))
    .slice(0, 3)
    .map((log, index) => {
      const catalogGame = gameRecords.find(
        (game) => game.name.toLowerCase() === log.game.toLowerCase()
      );
      const logImage = log.imageURL && log.imageURL !== "undefined"
        ? log.imageURL
        : undefined;

      return {
        id: log._id ?? `${log.game}-${getPlayLogTimes(log)}-${index}`,
        name: log.game,
        lastPlayed: log.playedAt || log.createdAt || "Date not recorded",
        image: catalogGame?.image || "/bgc-logo.png",
        submittedBy: log.userId || "Unknown member",
      };
    });
}

export default function Home() {
  const {status} = useSession()
  const isLoggedIn = status === "authenticated"
  const [gamesRecent, setGamesRecent] = useState<Game[]>([]);
  const [isLoadingRecentGames, setIsLoadingRecentGames] = useState(true);
  const [recentGamesError, setRecentGamesError] = useState("");

  useEffect(() => {
    let cancelled = false;

    getGamesRecent()
      .then((data) => {
        if (!cancelled) {
          setGamesRecent(data);
          setRecentGamesError("");
        }
      })
      .catch((error: unknown) => {
        console.error("Could not load recent games.", error);
        if (!cancelled) {
          setRecentGamesError("Recent games could not be loaded.");
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoadingRecentGames(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

    return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0b1020",
        color: "#fff",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <section
        style={{
          minHeight: "45vh",
          display: "grid",
          gridTemplateRows: "1fr auto",
          alignItems: "center",
          justifyItems: "center",
          background:
            "linear-gradient(rgba(11,16,32,0.82), rgba(29,78,216,0.65)), url('/bgc-background.gif') center/cover no-repeat",
          padding: "2rem 2rem",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "750px" }}>
          <p
            style={{
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#93c5fd",
              fontSize: "0.8rem",
              fontWeight: 700,
            }}
          >
            UGA BOARD GAME CLUB
          </p>

          <h1
            style={{
              fontSize: "clamp(2rem, 4.2vw, 3.5rem)",
              margin: "1rem 0",
              lineHeight: 1.1,
            }}
          >
            Welcome to UGA&apos;s Board Game Club
          </h1>

          <p
            style={{
              fontSize: "1.1rem",
              lineHeight: 1.7,
              color: "#dbeafe",
            }}
          >
            Discover our board game collection, explore recent game nights,
            see who played last, and find out who won. Your next favorite
            game starts here!
          </p>

          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
              marginTop: "2rem",
            }}
          >
            <Link
              href="/library"
              style={{
                background: "#facc15",
                color: "#111827",
                padding: "0.9rem 1.5rem",
                borderRadius: "999px",
                textDecoration: "none",
                fontWeight: 700,
              }}
            >
              Explore Games
            </Link>
            {isLoggedIn && (
            <Link
              href="/activity-log"
              style={{
                border: "1px solid white",
                color: "#fff",
                padding: "0.9rem 1.5rem",
                borderRadius: "999px",
                textDecoration: "none",
                fontWeight: 700,
              }}
            >
              View Activity
            </Link>)}
          </div>

        </div>

        <Link
        href="https://discord.gg/YUzrCvmRSy"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.65rem",
          alignSelf: "center",
          padding: "0.7rem 1.2rem",
          borderRadius: "999px",
          background: "#fff",
          color: "#5865f2",
          textDecoration: "none",
          fontWeight: 700,
          marginTop: "1.5rem",
        }}
        >
        <Image
          src="/images/discord-logo.png"
          alt=""
          width={28}
          height={28}
        />
        Join Our Discord Server
        </Link>
      </section>

      <section
        id="games"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "4rem 2rem",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <p
            style={{
              color: "#93c5fd",
              letterSpacing: "0.2em",
              fontSize: "0.8rem",
              fontWeight: 700,
            }}
          >
            DISCOVER YOUR NEXT FAVORITE
          </p>

          <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>
            Our Board Game Collection
          </h2>

          <p style={{ color: "#cbd5e1", lineHeight: 1.6 }}>
            Check out our featured games and see the latest winners.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
            gap: "1.5rem",
          }}
        >
          {isLoadingRecentGames && <p role="status">Loading recent games...</p>}
          {!isLoadingRecentGames && recentGamesError && (
            <p role="alert">{recentGamesError}</p>
          )}
          {!isLoadingRecentGames && !recentGamesError && gamesRecent.length === 0 && (
            <p>No recent game plays yet.</p>
          )}
          {gamesRecent.map((game) => (
            <article
              key={game.id}
              style={{
                background: "#172033",
                border: "1px solid #334155",
                borderRadius: "16px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "relative",
                  height: "200px",
                  background: "#1e293b",
                }}
              >
                <Image
                  src={game.image}
                  alt={game.name}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                  unoptimized
                />
              </div>

              <div style={{ padding: "1.5rem" }}>
                <h3 style={{ fontSize: "1.4rem", marginTop: 0 }}>
                  {game.name}
                </h3>

                <p style={{ color: "#cbd5e1", lineHeight: 1.6 }}>
                  Last played: {game.lastPlayed}
                </p>
                <p style={{ color: "#93c5fd", lineHeight: 1.6 }}>
                  Submitted by: {game.submittedBy}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
