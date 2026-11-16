"use client"
import LogList from "@/components/loglist";
import "./activity-log.css"
import NewEntry from "@/components/newentry";
import SearchBar from "@/components/searchbar";
import { SubmitEvent, ChangeEvent, useEffect, useState } from "react";
import { PlayLogType } from "../../../models/playLogSchema";
import ActivityLog from "@/components/activitylog";
import { GameData } from "../library/file-parser";
import { useSession } from "next-auth/react";
import { useAuth } from "@/context/auth-provider";

type SearchType = {
  searchTerm: string
}

export default function ActivityLogPage() {
  const {status} = useSession()
  const isLoggedIn = status === "authenticated";
  const [isAdding, setIsAdding] = useState(false)
  const { isAdmin} = useAuth()
  const [logs, setLogs] = useState<PlayLogType[]>([])
  const [games, setGames] = useState<GameData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingGames, setIsLoadingGames] = useState(true)
  const [search, setSearch] = useState<string>('')
  const [searchTerm, setSearchTerm] = useState<SearchType>({searchTerm:''})
  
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
        setSearch("")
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

            const getGames = await Promise.all(data.games.map((game: GameData) => game))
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
  let filteredList = logs

  const filterList = () => {
    filteredList = logs.filter((log) => {
      if(log.game.toLowerCase().indexOf(search) != -1){
        return true
      }
      if(log.playedAt.toLowerCase().indexOf(search) != -1){
        return true
      }
      for(let player of log.playedWith){
        if(player.toLowerCase().indexOf(search) != -1){
          return true
        }
      }
      if(log.notes === undefined? false : log.notes.indexOf(search) != -1){
        return true
      }
    })
      logList = (
        <LogList>
        {
          filteredList.map((log: PlayLogType, index: number) => 
          (<ActivityLog log={log} key={index} games={games}/>))
        }
        </LogList>
      )
  }
  void filterList()
  

  let gamesNameList = ["Games Loading. ."]
  if(isLoadingGames) {
    gamesNamesList = ["Games Loading. ."]
  } else {
    gamesNameList = games.map((game:GameData) => {
      return game.name
    })
  }

  const handleSubmit = (e: SubmitEvent) => {
        e.preventDefault()
        setSearch(searchTerm.searchTerm)
        filterList()
        setSearchTerm({searchTerm:''})
      }
  
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      const {name, value} = e.target
      setSearchTerm((prev) => ({
        ...prev,
        [name]:[value],
      }))
    }

  return (
    <main>
      {isLoggedIn && (
        <div className="loggedIn">
          <div>
          <h1>Activity Logger</h1>
          <div className="searchAdd">
            <div className="searchBar">
              <form onSubmit={handleSubmit}>
                  <input onChange={handleChange} name="searchTerm" type="text" value={searchTerm.searchTerm}/>
                  <button type="submit">Search</button>
              </form>
            </div>
            {isAdmin && !isLoadingGames && (
              <button onClick={openPrompt}>Add new entry</button>
            )}
          </div>
          {isAdmin && isAdding && !isLoadingGames && (
            <div id="popup">
              <div className="newItem">
                <NewEntry gameNames={gamesNameList} currentData={undefined}/>
                <button onClick={closePrompt}>Close</button>
              </div>
            </div>
          )}
        </div>
        {logList}
      </div>
      )}
      {!isLoggedIn && (
        <div><h1>Must Be Logged In to View Activity Logs</h1></div>
      )}
    </main>
  )
}