import Image from "next/image"
import styles from "./activitylog.module.css"
import { PlayLogType } from "../../models/playLogSchema";
import { useEffect, useState } from "react";
import { GameData } from "@/app/library/file-parser";
import { useAuth } from "@/context/auth-provider";
import NewEntry from "./newentry";

type propsType = {
    log:PlayLogType,
    games: GameData[]
    key: number
}

export default function ActivityLog(props: propsType){
    const [games, setGames] = useState<GameData[]>([])
    const [isLoadingGames, setIsLoadingGames] = useState(true)
    const { isAdmin } = useAuth();
    const [isEditing, setIsEditing] = useState(false)

    const deleteOnClick = () => {
        const response = fetch(`/api/play-logs/${props.log._id}`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json"
          },
        });
        
    }
    const editOnClick = () => {
        if(isEditing){
            setIsEditing(false)
        } else {
            setIsEditing(true)
        }
    }


    let url
    for(let i = 0; i < props.games.length; i++){
        if(props.log.game == props.games[i].name){
            url = props.games[i].image
        }
    }
    if(url == "" || url == undefined){
        url = "/bgc-logo.png"
    }
    let gameNames = props.games.map((game) => game.name)
    let currLog = props.log
    return (
        <div className={styles.outerFlex}>
            <div className={styles.card}>
                <div>
                    <Image src={url} alt="Activity being logged" loading="eager" height={250} width={250} unoptimized/>
                </div>
                <div>
                    {isEditing && (
                        <NewEntry gameNames={gameNames} currentData={currLog}/>
                   )}
                   {!isEditing && (
                        <ul>
                            <li>Game Name: {props.log.game}</li>
                            <li>People Who Played: {props.log.playedWith?.join(", ")}</li>
                            <li>Optional Time: {props.log.playedAt}</li>
                            <li>Optional Scores: {props.log.score}</li>
                            <li>Optional Note: {props.log.notes}</li>
                        </ul>
                   )}
                </div>
            </div>
            <div className={styles.innerFlex}>
                {!isEditing && isAdmin && (<button onClick={() => editOnClick()}>Edit Entry</button>)}
                {isEditing && isAdmin && (<button onClick={() => editOnClick()}>Close Editing</button>)}
                {isAdmin && (<button onClick={deleteOnClick}className={styles.deleteButton} >Delete Entry</button>)}
            </div>
        </div>
    )
}