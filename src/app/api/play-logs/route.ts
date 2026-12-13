import connectMongoDB from "../../../../config/mongodb";
import PlayLog from "../../../../models/playLogSchema";
import { NextResponse, NextRequest } from "next/server";
import { auth } from "@/auth";
import User from "../../../../models/UserSchema";

export async function GET(request: NextRequest) {
    try {
        await connectMongoDB();

        const activityLogs= await PlayLog.find();
        return NextResponse.json({ activityLogs }, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { error: (error as Error).message },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const session = await auth();

        if (!session?.user?.email) {
            return NextResponse.json(
                { error: "You must be logged in." },
                { status: 401 }
            );
        }

        const body = await request.json();

        await connectMongoDB();
        const user = await User.findOne({ email: session.user.email }).select("username");
        if (!user) {
            return NextResponse.json(
                { error: "Your account could not be found." },
                { status: 404 }
            );
        }

        body.userId = user.username;
        const log = await PlayLog.create(body);
        return NextResponse.json({ log }, { status: 201 });
    } catch (error) {
        return NextResponse.json(
            { error: (error as Error).message },
            { status: 500 }
        );
    }
}