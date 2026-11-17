import connectMongoDB from "../../../../config/mongodb";
import PlayLog from "../../../../models/playLogSchema";
import { NextResponse, NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    try {
        await connectMongoDB();

        const activityLogs= await PlayLog.find();
        return NextResponse.json({ activityLogs }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: (error as Error).message }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        await connectMongoDB();
        const log = await PlayLog.create(body);
        return NextResponse.json({ log }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: (error as Error).message }, { status: 500 });
    }
}