"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import styles from "./navbar.module.css";
import Banner from "./banner";
import { useSession, signIn, signOut } from "next-auth/react";
import SignupForm from "./SignupForm";

export default function NavBar() {
  const router = useRouter();
  const { status } = useSession();
  const isLoggedIn = status === "authenticated";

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
              onClick={() => isLoggedIn ? signOut() : router.push("/signup")}
            >
              {isLoggedIn ? "Logout" : "Sign Up"}
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}

