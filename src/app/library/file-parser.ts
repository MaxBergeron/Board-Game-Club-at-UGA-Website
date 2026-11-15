
export type GameData = {
  name: string;
  image: string;
  minNumOfPlayers: number;
  maxNumOfPlayers: number;
  playingTime: number;
  weight: number;
  rating: number;
  releaseYear: number;
};

export async function setFileNames(): Promise<string[]> {
  const response = await fetch("/file-names.json");
  if (!response.ok) {
    throw new Error(`Could not load the game list (${response.status}).`);
  }

  const fileNames = await response.json();

  return fileNames;
}

function getNumericValue(xmlDoc: Document, selector: string): number {
  const value = Number(xmlDoc.querySelector(selector)?.getAttribute("value"));
  return Number.isFinite(value) ? value : 0;
}

export async function fetchGameData(filename: string): Promise<GameData> {
  const response = await fetch(`/board-game-entries/${encodeURIComponent(filename)}`);
  if (!response.ok) {
    throw new Error(`Could not load ${filename} (${response.status}).`);
  }

  const xmlDoc = new DOMParser().parseFromString(await response.text(), "application/xml");
  if (xmlDoc.querySelector("parsererror")) {
    throw new Error(`The game data for ${filename} is invalid.`);
  }

  return {
    name: xmlDoc.querySelector('name[type="primary"]')?.getAttribute("value") ?? "Unknown game",
    image: xmlDoc.querySelector("image")?.textContent?.trim() ?? "",
    minNumOfPlayers: getNumericValue(xmlDoc, "minplayers"),
    maxNumOfPlayers: getNumericValue(xmlDoc, "maxplayers"),
    playingTime: getNumericValue(xmlDoc, "playingtime"),
    weight: getNumericValue(xmlDoc, "averageweight"),
    rating: getNumericValue(xmlDoc, "average"),
    releaseYear: getNumericValue(xmlDoc, "yearpublished"),
  };
}