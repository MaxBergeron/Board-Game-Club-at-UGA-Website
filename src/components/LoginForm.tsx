"use client";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { doCredentialLogin } from "../../src/actions/index";
import { useAuth } from "../context/auth-provider";

const LoginForm = () => {
  const router = useRouter();
  const { login } = useAuth();
  const [error, setError] = useState<string>("");

  async function onSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();

    try {
      const formData = new FormData(event.currentTarget);
      const response = await doCredentialLogin(formData);

      if (!response.success) {
        setError("Invalid email or password");
      } else {
        router.push("/");
      }
    } catch (error) {
      setError("An error occurred. Please try again.");
    }
  }

  return (
    <div className='ShowItemList'>
        <h1>Login</h1>
        <form onSubmit={onSubmit}>
            <label htmlFor="email"> Email Address</label>
            <input type="email" name="email"id="email" placeholder="Email"
            required
            />

            <label htmlFor="password" > Password </label>
            <input  type="password" name="password" id="password"  placeholder="Password"
             required
             />
            <button type="submit">
              Login
            </button>
        </form>

        {error && <p className="error">{error}</p>}
        Don't you have an account?
        <a href="/signup">Sign up</a>
    </div>

  );
};

export default LoginForm;