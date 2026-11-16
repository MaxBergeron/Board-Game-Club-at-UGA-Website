import connectMongoDB from "../../../../config/mongodb";
import Game from "../../../../models/gameSchema";
import PlayLog from "../../../../models/playLogSchema"
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    try {
        await connectMongoDB();
        const games = await Game.find();
        return NextResponse.json({ games }, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { error: (error as Error).message },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        await connectMongoDB();
        const game = await Game.create(body);
        return NextResponse.json({ game });
    } catch (error) {
        return NextResponse.json({ error: (error as Error).message }, { status: 500 });
    }
}