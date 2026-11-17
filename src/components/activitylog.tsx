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
    onUpdated: (log: PlayLogType) => void
    onDeleted: (id: string) => void
}

export default function ActivityLog(props: propsType){
    const [games, setGames] = useState<GameData[]>([])
    const [isLoadingGames, setIsLoadingGames] = useState(true)
    const { isAdmin } = useAuth();
    const [isEditing, setIsEditing] = useState(false)
    const [deleteError, setDeleteError] = useState("")

    const deleteOnClick = async () => {
        const prompt = window.confirm("Are you sure you want to delete this entry?");
        if(!prompt){
            return
        }
        if (!props.log._id) {
            setDeleteError("Could not delete the play log because it has no ID.")
            return
        }

        setDeleteError("")
        try {
            const response = await fetch(`/api/play-logs/${props.log._id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                },
            })
            const result = await response.json()
            if (!response.ok) {
                throw new Error(result.error ?? result.message ?? "Could not delete the play log.")
            }
            props.onDeleted(props.log._id)
        } catch (error) {
            setDeleteError(error instanceof Error ? error.message : "Could not delete the play log.")
        }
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
                        <NewEntry
                            gameNames={gameNames}
                            currentData={currLog}
                            onSaved={(log) => {
                                props.onUpdated(log)
                                setIsEditing(false)
                            }}
                        />
                   )}
                   {!isEditing && (
                        <ul>
                            <li>Game Name: {props.log.game}</li>
                            <li>Played with: {props.log.playedWith?.length === 0 ? "N/A" : props.log.playedWith?.join(", ")}</li>
                            <li>Played on: {props.log.playedAt}</li>
                            <li>Scores: {props.log.score}</li>
                            <li>Notes: {props.log.notes}</li>
                        </ul>
                   )}
                </div>
            </div>
            <div className={styles.innerFlex}>
                {!isEditing && isAdmin && (<button onClick={() => editOnClick()}>Edit Entry</button>)}
                {isEditing && isAdmin && (<button onClick={() => editOnClick()}>Close Editing</button>)}
                {isAdmin && (<button onClick={deleteOnClick}className={styles.deleteButton} >Delete Entry</button>)}
            </div>
            {deleteError && <p role="alert">{deleteError}</p>}
        </div>
    )
}