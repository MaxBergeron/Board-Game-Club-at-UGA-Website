"use server";
import { signIn, signOut } from "@/auth";

export async function doLogout() {
  await signOut({ redirectTo: "/" });
}

export async function doCredentialLogin(formData:FormData) {
  const email = formData.get("email") as string | null;
  const password = formData.get("password") as string | null;

 try {
    await signIn("credentials", {
      email,
      password,
      redirect: false, 
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}