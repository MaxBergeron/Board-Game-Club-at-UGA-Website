"use client";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { useAuth } from "@/context/auth-provider";
import { signIn } from "next-auth/react";

const SignupForm = () => {
  const router = useRouter();
  const { login, authenticate } = useAuth();
  const [errorMessage, setErrorMessage] = useState<string>("");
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
        }),
      });

      const data = await response.json();

      if (response.ok) {
        const result = await signIn("credentials", {
            email,
            password,
            redirect: false,
        });

      if (result?.error) {
        console.error("Account created, but automatic login failed.");
        return;
      }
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
    <>

      <h1>Signup</h1>
      <form onSubmit={handleSubmit}>
        <div>
        <label htmlFor="username" >Username</label>
        <input type="text" name="username" id="username" required />
        </div>

        <div className="flex flex-col">
        <label htmlFor="email"> Email Address </label>
        <input name="email" id="email" required />
        </div>

        <div>
        <label htmlFor="password"> Password </label>
         <input   type="password"  name="password" id="password" required />
        </div>

        <button type="submit" > Signup </button>
        {errorMessage && <p className="error">{errorMessage}</p>}
    </form>
        Already have an account?
        <a href="/login">Login</a>
    </>
  );
};

export default SignupForm;