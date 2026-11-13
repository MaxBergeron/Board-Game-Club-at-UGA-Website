"use client"
import {useAuth} from "@/context/auth-provider";
import { useState } from "react";
import axios from "axios";
import { XMLParser } from "fast-xml-parser";

export default function AdminView() {
  const { isAdmin } = useAuth();
  return (
    <main>
      {isAdmin && (
      <div>
        <h1>Admin View</h1>
        <p>Download new games</p>
        <form onSubmit={handleDownload}>
          <input type="text" placeholder="Enter bgg game ID, or multiple IDs separated by commas" />
          <button type="submit">Download</button>
          <p>Example: 12345,67890</p>
          <h3>Console Output</h3>
          <pre id="console-output"></pre>
        </form>
      </div>
      )} {!isAdmin && (
        <h1>You are not an admin. Return to homepage. <a href="/">Click here</a></h1>
      )}

    </main>
  );
}

const handleDownload = async (event: React.FormEvent) => {
  const baseUrl = "https://boardgamegeek.com/xmlapi2/thing?type=boardgame&stats=1&id=";
  const value = "42e97112-637c-4104-87bc-798da1f00391"

  event.preventDefault();
  const input = document.querySelector("input[type='text']") as HTMLInputElement;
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
const name = jsonObj?.items?.item?.name[0]?.value || "Unknown Name";
const minNumOfPlayers = jsonObj?.items?.item?.minplayers?.value || null;
const maxNumOfPlayers = jsonObj?.items?.item?.maxplayers?.value || null;
const releaseYear = jsonObj?.items?.item?.yearpublished?.value || null;
const playingTime = jsonObj?.items?.item?.playingtime?.value || "N/A";
const rating = jsonObj?.items?.item?.statistics?.ratings?.average?.value || "N/A";
const weight = jsonObj?.items?.item?.statistics?.ratings?.averageweight?.value || "N/A";
const image = jsonObj?.items?.item?.image || null;

  return {
    name,
    minNumOfPlayers,
    maxNumOfPlayers,
    releaseYear,
    image,
    playingTime,
    rating,
    weight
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

  console.log("Saved game:", data);
}
