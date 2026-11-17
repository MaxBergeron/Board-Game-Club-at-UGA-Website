import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import styles from "./account.module.css";

export const instant = false;

export default async function AccountPage() {
  const session = await auth();

  // Redirect users who are not logged in
  if (!session?.user) {
    redirect("/login");
  }

  const username = session.user.name || "User";
  const email = session.user.email || "Not provided";
  const initials = username
    .split(" ")
    .map((part) => part[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  return (
    <main className={styles.container}>
      <div className={styles.accountCard}>
        <div className={styles.header}>
          <Link href="/" className={styles.backLink}>
            ← Back to Home
          </Link>

          <h1>Account Information</h1>
          <p>View your Momentum account details.</p>
        </div>

        <div className={styles.profileSection}>
          <div className={styles.avatar}>{initials}</div>

          <div className={styles.profileText}>
            <h2>{username}</h2>
            <p>{email}</p>
          </div>
        </div>

        <div className={styles.divider}></div>

        <section className={styles.detailsSection}>
          <h3>Personal Details</h3>

          <div className={styles.detailRow}>
            <span className={styles.label}>Username</span>
            <span className={styles.value}>{username}</span>
          </div>

          <div className={styles.detailRow}>
            <span className={styles.label}>Email Address</span>
            <span className={styles.value}>{email}</span>
          </div>

          <div className={styles.detailRow}>
            <span className={styles.label}>Account Type</span>
            <span className={styles.value}>
              {session.user.isAdmin ? "Administrator" : "Standard User"}
            </span>
          </div>
        </section>

        <div className={styles.footer}>
          <Link href="/activity-log" className={styles.activityButton}>
            View Activity Log
          </Link>
        </div>
      </div>
    </main>
  );
}