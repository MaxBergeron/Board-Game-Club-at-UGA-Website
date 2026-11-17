"use client"
import LogList from "@/components/loglist";
import "./activity-log.css"
import NewEntry from "@/components/newentry";
import SearchBar from "@/components/SearchBar";
import { useEffect, useState } from "react";
import { PlayLogType } from "../../../models/playLogSchema";
import ActivityLog from "@/components/activitylog";
import { GameData } from "../library/file-parser";
import { useSession } from "next-auth/react";
import { useAuth } from "@/context/auth-provider";

export default function ActivityLogPage() {
  const { status } = useSession()
  const isLoggedIn = status === "authenticated";
  const [isAdding, setIsAdding] = useState(false)
  const { isAdmin } = useAuth()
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
        const response = await fetch("/api/play-logs",
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json'
            },
          })
        const data = await response.json()
        if (!response.ok) {
          throw new Error(data.error);
        }

        const getLogs = await Promise.all(data.activityLogs.map((log: PlayLogType) => log))
        if (!isCancelled) {
          setLogs(getLogs)
        }

      } catch (e) {
        if (!isCancelled) {
          console.error(e)
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false)
        }

      }
    }

    void loadLogs();

    async function getGameList() {
      try {
        const response = await fetch("/api/games",
          {
            method: "GET",
            headers: {
              'Content-Type': 'application/json'
            }
          }
        )
        const data = await response.json()
        if (!response.ok) {
          throw new Error(data.error)
        }

        const getGames = await Promise.all(data.games.map((game: GameData) => game))
        if (!isCancelled) {
          setGames(getGames)
        }
      } catch (e) {
        if (!isCancelled) {
          console.error(e)
        }
      } finally {
        if (!isCancelled) {
          setIsLoadingGames(false)
        }
      }

    }
    void getGameList()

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
    <main>
      {isLoggedIn && (
        <div className="loggedIn">
          <div>
            <div className="searchAdd">
              <h1>Activity Log</h1>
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
            {isLoggedIn && isAdding && !isLoadingGames && (
              <div id="popup">
                <div className="newItem">
                  <NewEntry gameNames={gamesNameList} currentData={undefined} onSaved={handleCreatedLog} />
                  <button onClick={closePrompt}>Close</button>
                </div>
              </div>
            )}
          </div>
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
      {!isLoggedIn && (
        <div className="loggedOut"><h1>Must Be Logged In to View Activity Logs</h1></div>
      )}
    </main>
  )
}