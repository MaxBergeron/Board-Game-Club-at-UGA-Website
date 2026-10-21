"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useAuth } from "../context/auth-provider";
import styles from "./navbar.module.css";
import Banner from "./banner";

export default function NavBar() {
  const { isLoggedIn, login, logout } = useAuth();
  const pathname = usePathname();

  return (
    <>
      {pathname === "/" && <Banner />}
      <header className={styles.header}>
        <nav className={styles.navbar}>
          <Link href="/" className={styles.brand}>
            <Image
              src="/bgc-logo.png"
              alt="BGC Logo"
              className={styles.logo}
              width={50}
              height={50}
            />

            <span className={styles.brandText}>
              Board Game Club
              <small>Library and Activity Logger</small>
            </span>
          </Link>

          <div className={styles.links}>
            <Link href="/">Home</Link>
            <Link href="/library">Library</Link>

            {isLoggedIn && <Link href="/activity-log">Activity Log</Link>}

            <button
              type="button"
              className={styles.authButton}
              onClick={isLoggedIn ? logout : login}
            >
              {isLoggedIn ? "Logout" : "Login"}
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
