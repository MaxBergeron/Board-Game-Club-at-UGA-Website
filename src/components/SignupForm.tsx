"use client";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { useSession } from "next-auth/react";
import { doCredentialLogin } from "@/actions";
import styles from "./auth-form.module.css";

const SignupForm = () => {
  const router = useRouter();
  const { update } = useSession();
  const [errorMessage] = useState<string>("");
  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();

    try {
      const formData = new FormData(event.currentTarget);

      const username = formData.get("username") as string | null;
      const email = formData.get("email") as string | null;
      const password = formData.get("password") as string | null;

      const response = await fetch(`/api/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          email,
          password,
          isAdmin: false,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        const result = await doCredentialLogin(formData);

      if (result?.error) {
        console.error("Account created, but automatic login failed.");
        return;
      }
        await update();
        router.push("/");
        router.refresh();
      } else {
        console.error(data);
      }
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <h1 className={styles.heading}>Signup</h1>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="username">Username</label>
            <input type="text" name="username" id="username" required />
          </div>

          <div className={styles.field}>
            <label htmlFor="email">Email Address</label>
            <input type="email" name="email" id="email" required />
          </div>

          <div className={styles.field}>
            <label htmlFor="password">Password</label>
            <input type="password" name="password" id="password" required />
          </div>

          <button className={styles.button} type="submit">
            Signup
          </button>
        </form>
        {errorMessage && (
          <p className={styles.error} role="alert">
            {errorMessage}
          </p>
        )}
        <p className={styles.prompt}>
          Already have an account?
          <a href="/login">Login</a>
        </p>
      </section>
    </main>
  );
};

export default SignupForm;