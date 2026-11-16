import { NextRequest } from "next/server";
import User from "../../../../models/UserSchema";
import bcrypt from "bcryptjs";
import connectMongoDB from "../../../../config/mongodb";

export const POST = async (request: NextRequest) => {
  const { email, password } = await request.json();

  await connectMongoDB();
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return new Response(JSON.stringify({ error: "User not found" }), {
        status: 404,
        headers: {
          "Content-Type": "application/json",
        },
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return new Response(JSON.stringify({ error: "Invalid password" }), {
        status: 401,
        headers: {
          "Content-Type": "application/json",
        },
      });
    }

    return new Response(JSON.stringify({ message: "Login successful" }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to login" }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
};