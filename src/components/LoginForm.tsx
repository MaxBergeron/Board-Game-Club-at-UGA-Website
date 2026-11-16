"use client";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { doCredentialLogin } from "../../src/actions/index";
import { useSession } from "next-auth/react";
import styles from "./auth-form.module.css";

const LoginForm = () => {
  const router = useRouter();
  const { update } = useSession();
  const [error, setError] = useState<string>("");

  async function onSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();

    try {
      const formData = new FormData(event.currentTarget);
      const response = await doCredentialLogin(formData);

      if (!response.success) {
        setError("Invalid email or password");
      } else {
        await update();
        router.replace("/");
        router.refresh();
      }
    } catch (error) {
      setError("An error occurred. Please try again.");
    }
  }

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <h1 className={styles.heading}>Login</h1>
        <form className={styles.form} onSubmit={onSubmit}>
          <div className={styles.field}>
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Email"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Password"
              required
            />
          </div>

          <button className={styles.button} type="submit">
            Login
          </button>
        </form>

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
        <p className={styles.prompt}>
          Don&apos;t have an account?
          <a href="/signup">Sign up</a>
        </p>
      </section>
    </main>
  );
};

export default LoginForm;