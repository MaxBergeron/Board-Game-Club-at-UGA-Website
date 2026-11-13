import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFoundPage() {
  return (
    <main className={styles.notFound}>
      <section className={styles.card}>
        <p className={styles.code}>404</p>
        <h1 className={styles.heading}>Page not found</h1>
         <p>This page does not exist</p>
        <Link className={styles.homeLink} href="/">
          Return to home
        </Link>
      </section>
    </main>
  );
}