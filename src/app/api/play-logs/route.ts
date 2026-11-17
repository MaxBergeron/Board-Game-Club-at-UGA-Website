import connectMongoDB from "../../../../config/mongodb";
import PlayLog from "../../../../models/playLogSchema";
import { NextResponse, NextRequest } from "next/server";
import { auth } from "@/auth";

export async function GET(request: NextRequest) {
    try {
        await connectMongoDB();

        const activityLogs = await PlayLog.find();
        return NextResponse.json({ activityLogs });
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

        const log = await PlayLog.create({
            ...body,
            userId: session.user.email,
        });

        return NextResponse.json({ log }, { status: 201 });
    } catch (error) {
        return NextResponse.json(
            { error: (error as Error).message },
            { status: 500 }
        );
    }
}