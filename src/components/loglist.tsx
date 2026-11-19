import { JSXElementConstructor, ReactElement, ReactNode, ReactPortal } from "react";
import ActivityLog from "./activitylog";
import styles from "./loglist.module.css"
export default function LogList(props: { children?: ReactNode }) {
    return (
        <div className={styles.activityGrid}>
            {props.children}
        </div>
    );
}