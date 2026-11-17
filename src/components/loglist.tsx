import { PropsWithChildren } from "react";
import styles from "./loglist.module.css";

export default function LogList({ children }: PropsWithChildren) {
    return (
        <div className={styles.activityGrid}>
            {children}
        </div>
    );
}