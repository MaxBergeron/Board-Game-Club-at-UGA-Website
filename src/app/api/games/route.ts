import connectMongoDB from "../../../../config/mongodb";
import Game from "../../../../models/gameSchema";
import PlayLog from "../../../../models/playLogSchema"
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/require-admin";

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
        const authError = await requireAdmin();
        if (authError) return authError;

        const body = await request.json();
        await connectMongoDB();
        const game = await Game.create(body);
        return NextResponse.json({ game });
    } catch (error) {
        return NextResponse.json({ error: (error as Error).message }, { status: 500 });
    }
}