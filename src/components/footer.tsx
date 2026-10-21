"use client"; 
import Link from "next/link";
import styles from "./footer.module.css";
import { useEffect, useState } from "react";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <p className={styles.brand}>Board Game Club at UGA</p>

        <nav className={styles.links} aria-label="Footer navigation">
          <Link href="/">Home</Link>
          <Link href="/library">Library</Link>
        </nav>

        <p className={styles.copyright}>
          &copy; <CopyrightYear /> Board Game Club at UGA
        </p>
      </div>
    </footer>
  );
}

export function CopyrightYear() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  // Return a fallback or null during server prerendering to avoid hydration mismatches
  return <span>{year ?? "2026"}</span>; 
}