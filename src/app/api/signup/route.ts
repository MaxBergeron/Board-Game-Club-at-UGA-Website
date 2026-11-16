import { NextRequest } from "next/server";
import User from "../../../../models/UserSchema";
import bcrypt from "bcryptjs";
import connectMongoDB from "../../../../config/mongodb";

export const POST = async (request:NextRequest ) => {
    try {
        const {username, email, password} = await request.json();

        await connectMongoDB();
        const hashedPassword = await bcrypt.hash(password, 5);
        const newUser = {
            username,
            password: hashedPassword,
            email,
            isAdmin: false,
        }
        await User.create(newUser);

        return new Response(JSON.stringify({ message: "User created successfully" }), {
            status: 201,
            headers: {
                "Content-Type": "application/json",
            },
        });
  } catch (error) {
    console.error("Signup error:", error);
    return new Response(JSON.stringify({ error: "Failed to create user" }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
}