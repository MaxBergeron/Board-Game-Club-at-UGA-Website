import Image from "next/image"
import styles from "./activitylog.module.css"
export default function ActivityLog(){
    return (
        <div className={styles.outerFlex}>
            <div className={styles.innerFlex}>
                <div>
                    <Image src="/bgc-logo.png" alt="Activity being logged" loading="eager" height={125} width={250}/>
                </div>
                <div>
                <ul>
                        <li>Game Name: </li>
                        <li>People Who Played: </li>
                        <li>Optional Scores: </li>
                        <li>Optional Time: </li>
                        <li>Optional Note: </li>
                    </ul>
                </div>
            </div>
            <div className={styles.innerFlex}>
                <button>Edit Entry</button>
                <button className={styles.deleteButton} >Delete Entry</button>
            </div>
        </div>
    )
}