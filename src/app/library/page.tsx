"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import SearchBar from "@/components/SearchBar";
import styles from "./library.module.css";
import { GameData } from "./file-parser";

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
        <p><span>Players</span><strong>{game.minNumOfPlayers}–{game.maxNumOfPlayers}</strong></p>
        <p><span>Length</span><strong>{game.playingTime} minutes</strong></p>
        <p><span>Released</span><strong>{game.releaseYear}</strong></p>
        <p><span>Rating</span><strong>{game.rating.toFixed(2)} / 10</strong></p>
        <p><span>Weight</span><strong>{game.weight.toFixed(2)} / 5</strong></p>
      </div>
    </article>
  );
}

export default function LibraryPage() {
  const [games, setGames] = useState<GameData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sortDescendingDropdown, setSortDescendingDropdown] = useState(false);
  const [sortBy, setSortBy] = useState("name");
  const [search, setSearch] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadGames() {
      try {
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

        const loadedGames = await Promise.all(data.games.map((game: GameData) => game));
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

  const searchQuery = search.trim().toLowerCase();
  const filteredGames = games.filter((game) =>
    game.name.toLowerCase().includes(searchQuery)
  );

  const sortedGames = [...filteredGames].sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case "rating":
        comparison = a.rating - b.rating;
        break;
      case "players":
        comparison = a.maxNumOfPlayers - b.maxNumOfPlayers || a.minNumOfPlayers - b.minNumOfPlayers;
        break;
      case "time":
        comparison = a.playingTime - b.playingTime;
        break;
      case "weight":
        comparison = a.weight - b.weight;
        break;
      case "year":
        comparison = a.releaseYear - b.releaseYear;
        break;
      default:
        comparison = a.name.localeCompare(b.name);
    }

    if (comparison === 0) {
      comparison = a.name.localeCompare(b.name);
    }

    return sortDescendingDropdown ? -comparison : comparison;
  });

  let content;
  if (isLoading) {
    content = <p role="status">Loading games...</p>;
  } else {
    content = (
      <div className={styles.grid}>
        {sortedGames.map((game) => (
          <GameCard key={game.name} game={game} />
        ))}
      </div>
    );
  }

  return (
    <main className={styles.library}>
      <div className={styles.toolbar}>
        <h1 className={styles.heading}>Library</h1>
        <SearchBar
          className={styles.searchControls}
          value={search}
          onChange={setSearch}
          placeholder="Search games..."
          label="Search games"
        />
        <div className={styles.sortControls}>
          <label htmlFor="game-sort">Sort by</label>
          <select
            id="game-sort"
            value={sortBy}
            onChange={(event) => {
              setSortBy(event.target.value);
              setSortDescendingDropdown(false);
            }}
          >
            <option value="name">Name</option>
            <option value="rating">Rating</option>
            <option value="players">Players</option>
            <option value="time">Play time</option>
            <option value="weight">Weight</option>
            <option value="year">Release year</option>
          </select>
          <button
            className={styles.sortDirection}
            type="button"
            aria-label={`Sort ${sortDescendingDropdown ? "ascending" : "descending"}`}
            onClick={() => setSortDescendingDropdown((descending) => !descending)}
          >
            {sortDescendingDropdown ? "↓ Descending" : "↑ Ascending"}
          </button>
        </div>
      </div>
      {content}
    </main>
  );
}
