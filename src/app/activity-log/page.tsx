"use client"
import LogList from "@/components/loglist";
import "./activity-log.css"
import {useAuth} from "@/context/auth-provider";
import NewEntry from "@/components/newentry";
import SearchBar from "@/components/searchbar";
import { useState } from "react";



export default function ActivityLog() {
  const { isLoggedIn } = useAuth();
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
        {isLoggedIn && (
          <button onClick={openPrompt}>Add new entry</button>
        )}
      </div>
      {isLoggedIn && isAdding && (
        <div id="popup">
          <div className="newItem">
            <NewEntry />
            <button onClick={closePrompt}>Close</button>
          </div>
        </div>
      )}
      <LogList/>
    </main>
  );
}