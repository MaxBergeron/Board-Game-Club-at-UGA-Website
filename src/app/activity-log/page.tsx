"use client";

import LogList from "@/components/loglist";
import "./activity-log.css";
import NewEntry from "@/components/newentry";
import { FormEvent, ChangeEvent, useEffect, useState } from "react";
import { PlayLogType } from "../../../models/playLogSchema";
import ActivityLog from "@/components/activitylog";
import { GameData } from "../library/file-parser";
import { useSession } from "next-auth/react";

type SearchType = {
  searchTerm: string;
};

export default function ActivityLogPage() {
  const { data: session, status } = useSession();
  const isLoggedIn = status === "authenticated";
  const isAdmin = session?.user?.isAdmin === true;

  const [isAdding, setIsAdding] = useState(false);
  const [logs, setLogs] = useState<PlayLogType[]>([]);
  const [games, setGames] = useState<GameData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingGames, setIsLoadingGames] = useState(true);
  const [search, setSearch] = useState("");
  const [searchTerm, setSearchTerm] = useState<SearchType>({
    searchTerm: "",
  });

  const closePrompt = () => setIsAdding(false);
  const openPrompt = () => setIsAdding(true);

  useEffect(() => {
    let isCancelled = false;

    async function loadLogs() {
      try {
        const response = await fetch("/api/play-logs", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error);
        }

        if (!isCancelled) {
          setLogs(data.activityLogs);
        }
      } catch (e) {
        if (!isCancelled) console.error(e);
      } finally {
        if (!isCancelled) setIsLoading(false);
      }
    }

    async function getGameList() {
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

        if (!isCancelled) {
          setGames(data.games);
        }
      } catch (e) {
        if (!isCancelled) console.error(e);
      } finally {
        if (!isCancelled) setIsLoadingGames(false);
      }
    }

    void loadLogs();
    void getGameList();

    return () => {
      isCancelled = true;
    };
  }, []);

  const filteredList = logs.filter((log) => {
    const term = search.toLowerCase();

    return (
      log.game.toLowerCase().includes(term) ||
      log.playedAt.toLowerCase().includes(term) ||
      log.playedWith.some((player) =>
        player.toLowerCase().includes(term)
      ) ||
      (log.notes?.toLowerCase().includes(term) ?? false)
    );
  });

  const logList = (
    <LogList>
      {filteredList.map((log: PlayLogType, index: number) => (
        <ActivityLog
          log={log}
          key={index}
          games={games}
        />
      ))}
    </LogList>
  );

  const gamesNameList = isLoadingGames
    ? ["Games Loading. ."]
    : games.map((game) => game.name);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSearch(searchTerm.searchTerm);
    setSearchTerm({ searchTerm: "" });
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setSearchTerm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <main>
      {isLoggedIn && (
        <div className="loggedIn">
          <div>
            <h1>Activity Logger</h1>

            <div className="searchAdd">
              <div className="searchBar">
                <form onSubmit={handleSubmit}>
                  <input
                    onChange={handleChange}
                    name="searchTerm"
                    type="text"
                    value={searchTerm.searchTerm}
                  />
                  <button type="submit">Search</button>
                </form>
              </div>

              {isAdmin && !isLoadingGames && (
                <button onClick={openPrompt}>
                  Add new entry
                </button>
              )}
            </div>

            {isAdmin && isAdding && !isLoadingGames && (
              <div id="popup">
                <div className="newItem">
                  <NewEntry
                    gameNames={gamesNameList}
                    currentData={undefined}
                  />
                  <button onClick={closePrompt}>Close</button>
                </div>
              </div>
            )}
          </div>

          {isLoading ? <p>Loading activity logs...</p> : logList}
        </div>
      )}

      {!isLoggedIn && status !== "loading" && (
        <div className="loggedOut">
          <h1>Must Be Logged In to View Activity Logs</h1>
        </div>
      )}
    </main>
  );
}