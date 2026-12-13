"use client";

import LogList from "@/components/loglist";
import "./activity-log.css";
import NewEntry from "@/components/newentry";
import SearchBar from "@/components/SearchBar";
import { useEffect, useState } from "react";
import { PlayLogType } from "../../../models/playLogSchema";
import ActivityLog from "@/components/activitylog";
import { GameData } from "../library/file-parser";
import { useSession } from "next-auth/react";

export default function ActivityLogPage() {
  const { data: session, status } = useSession();
  const isLoggedIn = status === "authenticated";
  const [isAdding, setIsAdding] = useState(false)
  const isAdmin = session?.user?.isAdmin === true;
  const [logs, setLogs] = useState<PlayLogType[]>([])
  const [games, setGames] = useState<GameData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingGames, setIsLoadingGames] = useState(true)
  const [search, setSearch] = useState<string>('')

  const closePrompt = () => {
    setIsAdding(false)
  }

  const handleCreatedLog = (log: PlayLogType) => {
    setLogs((currentLogs) => [log, ...currentLogs])
    setIsAdding(false)
  }

  const handleUpdatedLog = (updatedLog: PlayLogType) => {
    setLogs((currentLogs) => currentLogs.map((log) =>
      log._id === updatedLog._id ? updatedLog : log
    ))
  }

  const handleDeletedLog = (id: string) => {
    setLogs((currentLogs) => currentLogs.filter((log) => log._id !== id))
  }

  const openPrompt = () => {
    setIsAdding(true)
  }

  let gamesNamesList: string[] = ["games loading. ."]
  let gamesUrlsList: string[] = ["/bgc-logo.png"]

  useEffect(() => {
    let isCancelled = false;

    async function loadLogs() {
      try {
        const response = await fetch("/api/play-logs?mine=true", {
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
        if (!isCancelled) {
          setIsLoading(false)
        }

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
  }, [])

  const searchQuery = search.trim().toLowerCase()
  const filteredList = logs.filter((log) =>
    log.game.toLowerCase().includes(searchQuery) ||
    (log.playedWith ?? []).some((player) => player.toLowerCase().includes(searchQuery)) ||
    (log.notes ?? "").toLowerCase().includes(searchQuery)
  )


  let gamesNameList = ["Games Loading. ."]
  if (isLoadingGames) {
    gamesNamesList = ["Games Loading. ."]
  } else {
    gamesNameList = games.map((game: GameData) => {
      return game.name
    })
  }

  return (
    <main className="activityPage">
      {isLoggedIn && (
        <div className="loggedIn">
          <header className="activityHeader">
            <div className="activityHeading">
              <p className="eyebrow">Club records</p>
              <h1>Activity Log</h1>
            </div>
            <div className="activityControls">
              <div className="searchBar">
                <SearchBar
                  value={search}
                  onChange={setSearch}
                  placeholder="Search play logs"
                  label="Search play logs"
                />
              </div>
              {isLoggedIn && !isLoadingGames && (
                <button onClick={openPrompt}>Add new entry</button>
              )}
            </div>
          </header>
          {isLoggedIn && isAdding && !isLoadingGames && (
            <section className="newEntryPanel" aria-label="Add activity log entry">
              <div className="newItem">
                <NewEntry gameNames={gamesNameList} currentData={undefined} onSaved={handleCreatedLog} />
                <button type="button" className="closeEntryButton" onClick={closePrompt}>Close</button>
              </div>
            </section>
          )}
          <LogList>
            {filteredList.map((log: PlayLogType, index: number) => (
              <ActivityLog
                log={log}
                key={log._id ?? index}
                games={games}
                onUpdated={handleUpdatedLog}
                onDeleted={handleDeletedLog}
              />
            ))}
          </LogList>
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