"use client"
import axios from "axios";
import { XMLParser } from "fast-xml-parser";
import { useSession } from "next-auth/react";
import { auth } from "../../auth";
import styles from "./admin-view.module.css";

export default function AdminView() {
  const { data: session, status } = useSession();
  const userName = session?.user?.name;
  const isAdmin = session?.user?.isAdmin;
  console.log(isAdmin);
  return (
    <main className={styles.admin}>
      {isAdmin && (
        <>
          <header className={styles.intro}>
            <h1>Library management</h1>
            <p>Import games from BoardGameGeek or remove games from the collection.</p>
          </header>

          <div className={styles.panelGrid}>
            <section className={styles.panel} aria-labelledby="download-heading">
              <div className={styles.panelHeader}>
                <span className={styles.step}>01</span>
                <div>
                  <h2 id="download-heading">Add games</h2>
                  <p>Bring new titles into the community library.</p>
                </div>
              </div>
              <form className={styles.form} onSubmit={handleDownload}>
                <label htmlFor="download-game-ids">BoardGameGeek game IDs</label>
                <div className={styles.inputRow}>
                  <input
                    id="download-game-ids"
                    name="gameIds"
                    type="text"
                    placeholder="e.g. 12345, 67890"
                  />
                  <button type="submit">Download games</button>
                </div>
                <p className={styles.hint}>Enter one ID or separate multiple IDs with commas.</p>
                <h3 className={styles.outputHeading}>Import activity</h3>
                <pre id="console-output" className={styles.output} aria-live="polite"></pre>
              </form>
            </section>

            <section className={styles.panel} aria-labelledby="delete-heading">
              <div className={styles.panelHeader}>
                <span className={styles.step}>02</span>
                <div>
                  <h2 id="delete-heading">Remove a game</h2>
                  <p>Remove a title using its BoardGameGeek ID.</p>
                </div>
              </div>
              <form className={styles.form} onSubmit={handleDelete}>
                <label htmlFor="delete-game-id">BoardGameGeek game ID</label>
                <div className={styles.inputRow}>
                  <input
                    id="delete-game-id"
                    name="gameId"
                    type="text"
                    placeholder="e.g. 12345"
                  />
                  <button className={styles.deleteButton} type="submit">Delete game</button>
                </div>
                <p className={styles.hint}>This removes the matching game from the library.</p>
                <h3 className={styles.outputHeading}>Removal activity</h3>
                <pre id="delete-console-output" className={styles.output} aria-live="polite"></pre>
              </form>
            </section>
          </div>
        </>
      )}
      {!isAdmin && (
        <section className={styles.accessMessage}>
          <p className={styles.eyebrow}>Restricted area</p>
          <h1>Admin access required</h1>
          <p>You need administrator access to manage the game library.</p>
          <a href="/">Return to homepage</a>
        </section>
      )}
    </main>
  );
}

const handleDownload = async (event: React.FormEvent) => {
  const baseUrl = "https://boardgamegeek.com/xmlapi2/thing?type=boardgame&stats=1&id=";

  event.preventDefault();
  const value = window.prompt("Enter your BoardGameGeek API key:") ?? "";
  if (!value) return;
  const input = event.currentTarget.querySelector("input[name='gameIds']") as HTMLInputElement;
  const gameIds = input.value.split(",").map(id => id.trim());
  const consoleOutput = document.getElementById("console-output") as HTMLPreElement;
  consoleOutput.textContent = "";
  gameIds.forEach(async id => {
    try {
      const response = await axios.get(`${baseUrl}${id}`, {
      headers: {
      'Authorization': `Bearer ${value}`
      }
      });
      const xmlData = response.data;
      const jsonData = convertXMLtoJSON(xmlData);
      console.log(JSON.stringify(jsonData, null, 2));
      const parsedData = parseJSON(jsonData);
      consoleOutput.textContent += `Successfully called API for Game ID: ${id}\n${JSON.stringify(parsedData, null, 2)}\n`;
      await uploadToMongo(parsedData);
    } catch (error) {
      consoleOutput.textContent += `Error fetching game ID: ${id}\n${error}\n`;
    }
  });
}

function convertXMLtoJSON(xmlString: string) {
  const options = {
    ignoreAttributes: false,
    attributeNamePrefix: "",
    allowBooleanAttributes: true
  };
  
  const parser = new XMLParser(options);
  const jsonObj = parser.parse(xmlString);
  
  return jsonObj;
}

function parseJSON(jsonObj: any) {

  const name = jsonObj?.items?.item?.name[0]?.value || jsonObj?.items?.item?.name?.value || "Unknown Name";
  const minNumOfPlayers = jsonObj?.items?.item?.minplayers?.value || null;
  const maxNumOfPlayers = jsonObj?.items?.item?.maxplayers?.value || null;
  const releaseYear = jsonObj?.items?.item?.yearpublished?.value || null;
  const playingTime = jsonObj?.items?.item?.playingtime?.value || "N/A";
  const rating = jsonObj?.items?.item?.statistics?.ratings?.average?.value || "N/A";
  const weight = jsonObj?.items?.item?.statistics?.ratings?.averageweight?.value || "N/A";
  const image = jsonObj?.items?.item?.image || null;
  const BGGID = jsonObj?.items?.item?.id || null;

  return {
    name,
    minNumOfPlayers,
    maxNumOfPlayers,
    releaseYear,
    image,
    playingTime,
    rating,
    weight,
    BGGID
  };
} 

async function uploadToMongo(gameData: any) {
   const response = await fetch("/api/games", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(gameData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error);
  }
}

const handleDelete = async (event: React.FormEvent) => {
  event.preventDefault();
  const input = event.currentTarget.querySelector("input[name='gameId']") as HTMLInputElement;
  const BGGID = parseInt(input.value.trim(), 10);
  const consoleOutput = document.getElementById("delete-console-output") as HTMLPreElement;
  consoleOutput.textContent = "";
  const mongoID = await getMongoIDbyBGGID(BGGID);
  if (mongoID) {
    consoleOutput.textContent += `Found MongoDB ID for game ID: ${BGGID} -> ${mongoID}\n`;
  } else {
    consoleOutput.textContent += `No MongoDB ID found for game ID: ${BGGID}\n`;
  }
  if (mongoID) {
    try {
      const response = await fetch(`/api/games/${mongoID}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error);
      }
      consoleOutput.textContent += `Successfully deleted game ID: ${BGGID} -> ${mongoID}\n${JSON.stringify(data, null, 2)}\n`;
    } catch (error) {
      consoleOutput.textContent += `Error deleting game ID: ${BGGID} -> ${mongoID}\n${error}\n`;
    }
  }
};

async function getMongoIDbyBGGID(gameID: number) {
  const response = await fetch("/api/games", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error);
  }
  for (const game of data.games) {
    if (game.BGGID === gameID) {
      return game._id;
    }
  }
  return null;
}
