"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import styles from "./navbar.module.css";
import Banner from "./banner";
import { useSession, signOut } from "next-auth/react";

export default function NavBar() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const isLoggedIn = status === "authenticated";
  const username = session?.user?.name?.trim() || "there";

  const pathname = usePathname();
  const { data: session, status } = useSession();

  const isLoggedIn = status === "authenticated";
  const username = session?.user?.name || "User";

  async function handleLogout() {
    await signOut({ redirectTo: "/" });
  }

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
            {isLoggedIn && (
              <span className={styles.welcome}>Welcome, {username}</span>
            )}
            <Link href="/">Home</Link>
            <Link href="/library">Library</Link>

            {isLoggedIn && (
              <>
                <Link href="/activity-log">Activity Log</Link>
                <Link href="/account">My Account</Link>
                <span>Welcome, {username}</span>

                <button
                  type="button"
                  className={styles.authButton}
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            )}

            {!isLoggedIn && (
              <>
                <Link href="/login">Login</Link>
                <Link href="/signup">Signup</Link>
              </>
            )}
          </div>
        </nav>
      </header>
    </>
  );
}