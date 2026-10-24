"use client"
import LogList from "@/components/loglist";
import "./activity-log.css"
import NewEntry from "@/components/newentry";
import SearchBar from "@/components/searchbar";
import { Activity, useState } from "react";



export default function ActivityLog() {
  const [isAdding, setIsAdding] = useState(false)

  const closePrompt = () => {
   setIsAdding(false)
  }

  const openPrompt = () => {
    setIsAdding(true)
  }

  return (
    <main>
      
      <h1>Activity Logger</h1>
      <div className="searchAdd">
        <SearchBar/>
        <button onClick = {() => openPrompt()}>Add new entry</button>
      </div>
      <div id="popup">
        <Activity mode = {isAdding ? 'visible' : 'hidden'} >
          <div className="newItem">
            <NewEntry/>
            <button onClick={closePrompt}>Close</button>
          </div>
        </Activity>
      </div>
      <LogList/>
    </main>
  );
}