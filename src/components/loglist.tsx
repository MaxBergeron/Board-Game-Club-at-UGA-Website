import ActivityLog from "./activitylog";
import styles from "./loglist.module.css"
export default function LogList(){
    return(
        <div className={styles.activityGrid}>
            <ActivityLog/>
            <ActivityLog/>
            <ActivityLog/>
            <ActivityLog/>
            <ActivityLog/>
            <ActivityLog/>
        </div>
    )
}