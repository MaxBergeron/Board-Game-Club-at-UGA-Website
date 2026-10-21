"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { fetchGameData, setFileNames, type GameData } from "./file-parser";
import styles from "./library.module.css";

function GameCard({ game }: { game: GameData }) {
  return (
    <article className={styles.entry}>
      <div className={styles.imageFrame}>
        {game.image && (
          <Image
            src={game.image}
            loading="eager"
            alt={`${game.name} box art`}
            className={styles.images}
            fill
            sizes="(max-width: 768px) 100vw, 16rem"
            unoptimized
          />
        )}
      </div>
      <h2 className={styles.boardGameName}>{game.name}</h2>
      <div className={styles.boardGameDetails}>
        <p>
          {game.minPlayers}–{game.maxPlayers} players
        </p>
        <p>{game.playTime} minutes</p>
        <p>Released {game.yearReleased}</p>
        <p>Rating: {game.rating.toFixed(2)} / 10</p>
        <p>Weight: {game.weight.toFixed(2)} / 5</p>
      </div>
    </article>
  );
}

export default function LibraryPage() {
  const [games, setGames] = useState<GameData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadGames() {
      try {
        const fileNames = await setFileNames();
        const loadedGames = await Promise.all(fileNames.map(fetchGameData));
        if (!cancelled) {
          setGames(loadedGames);
        }
      } catch (error) {
        if (!cancelled) {
          console.error(error);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadGames();
    return () => {
      cancelled = true;
    };
  }, []);

  let content;
  if (isLoading) {
    content = <p role="status">Loading games...</p>;
  } else {
    content = (
      <div className={styles.grid}>
        {games.map((game) => (
          <GameCard key={game.name} game={game} />
        ))}
      </div>
    );
  }

  return (
    <main className={styles.library}>
      <h1 className={styles.heading}>Library</h1>
      {content}
    </main>
  );
}
