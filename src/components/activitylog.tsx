import Image from "next/image"
import styles from "./activitylog.module.css"
import { PlayLogType } from "../../models/playLogSchema";
import { useEffect, useState } from "react";
import { GameType } from "../../models/gameSchema";

type propsType = {
    log:PlayLogType,
    gameNames: string[],
    gameUrls: string[],
    key: number
}

export default function ActivityLog(props: propsType){
    const [games, setGames] = useState<GameType[]>([])
    const [isLoadingGames, setIsLoadingGames] = useState(true)

    const deleteOnClick = () => {
        const response = fetch(`/api/play-logs/${props.log._id}`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json"
          },
        });
        
    }

    let url
    url = props.gameUrls[props.gameNames.indexOf(props.log.game)]
    console.log((props.log.game))
    if(url == "" || url == undefined){
        url = "/bgc-logo.png"
    }
    

    return (
        <div className={styles.outerFlex}>
            <div className={styles.card}>
                <div>
                    <Image src={url} alt="Activity being logged" loading="eager" height={250} width={250}/>
                </div>
                <div>
                    <ul>
                    
                        <li>Game Name: {props.log.game}</li>
                        <li>People Who Played: {props.log.playedWith?.join(", ")}</li>
                        <li>Optional Time: {props.log.playedAt}</li>
                        <li>Optional Scores: {props.log.score}</li>
                        <li>Optional Note: {props.log.notes}</li>
                    </ul>
                </div>
            </div>
            <div className={styles.innerFlex}>
                <button>Edit Entry</button>
                <button onClick={deleteOnClick}className={styles.deleteButton} >Delete Entry</button>
            </div>
        </div>
    )
}