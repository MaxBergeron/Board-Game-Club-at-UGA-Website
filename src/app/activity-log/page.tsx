"use client"
import LogList from "@/components/loglist";
import "./activity-log.css"
import {useAuth} from "@/context/auth-provider";
import NewEntry from "@/components/newentry";
import SearchBar from "@/components/searchbar";
import { useEffect, useState } from "react";
import { PlayLogType } from "../../../models/playLogSchema";
import ActivityLog from "@/components/activitylog";
import { GameType } from "../../../models/gameSchema";

export default function ActivityLogPage() {
  const { isLoggedIn } = useAuth();
  const [isAdding, setIsAdding] = useState(false)
  const [logs, setLogs] = useState<PlayLogType[]>([])
  const [games, setGames] = useState<GameType[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingGames, setIsLoadingGames] = useState(true)
  
  const closePrompt = () => {
   setIsAdding(false)
  }

  const openPrompt = () => {
    setIsAdding(true)
  }

  let gamesNamesList: string[] = ["games loading. ."]
  let gamesUrlsList: string[] = ["/bgc-logo.png"]

  useEffect(()=> {
  let isCancelled = false;

  async function loadLogs(){
    
    try {
      const response = await fetch("/api/play-logs", 
            {
                method: 'GET',
                headers: {
                    'Content-Type':'application/json'
                },
            })
      const data = await response.json()
      if(!response.ok){
        throw new Error(data.error);
      }

      const getLogs = await Promise.all(data.activityLogs.map((log: PlayLogType) => log))
      if(!isCancelled){
        setLogs(getLogs)
      }

    } catch (e) {
      if(!isCancelled){
        console.error(e)
      }
    } finally {
      if(!isCancelled){
        setIsLoading(false)
      }
    
  }
}
   void loadLogs();
    


    async function getGameList(){
        try {
            const response = await fetch("/api/games",
                {
                    method:"GET",
                    headers: {
                        'Content-Type':'application/json'
                    }
                }
            )
            const data = await response.json()
            if(!response.ok){
                throw new Error(data.error)
            }

            const getGames = await Promise.all(data.games.map((game: GameType) => game))
            if(!isCancelled){
                setGames(getGames)
            }
        } catch (e) {
            if(!isCancelled){
                console.error(e)
            }
        } finally {
            if(!isCancelled){
                setIsLoadingGames(false)
            }
        }
        
    }
    void getGameList()

  return () => {
      isCancelled = true;
    };
  }, [])

  let logList
  
  if(isLoading) {
    logList = <p>Logs loading. . </p>
  } else {
    if(isLoadingGames){
      gamesNamesList = ["games loading. ."]
      gamesUrlsList = ["/bgc-logo.png"]
    }

    gamesNamesList = games.map((game: GameType) => {
        return game.name
    })

    gamesUrlsList = games.map((game: GameType) => {
        return game.image == undefined ? "/bgc-logo.png" : game.image
      }
    )

    logList = (
      <LogList>
      {
        logs.map((log: PlayLogType, index: number) => 
        (<ActivityLog log={log} key={index} gameNames={gamesNamesList} gameUrls={gamesUrlsList}/>))
      }
      </LogList>
  )}
  return (
    <main>
      <div>
        <h1>Activity Logger</h1>
        <div className="searchAdd">
          <SearchBar/>
          {isLoggedIn && (
            <button onClick={openPrompt}>Add new entry</button>
          )}
        </div>
        {isLoggedIn && isAdding && (
          <div id="popup">
            <div className="newItem">
              <NewEntry gameNames={gamesNamesList} currentData={undefined}/>
              <button onClick={closePrompt}>Close</button>
            </div>
          </div>
        )}
      </div>
      {logList}
    </main>
  );
}