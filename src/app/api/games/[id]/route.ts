import connectMongoDB from "../../../../../config/mongodb";
import Game from "../../../../../models/gameSchema";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/require-admin";



export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        await connectMongoDB();

        const game = await Game.findById(id);
        return NextResponse.json({ game });
    } catch (error) {
        return NextResponse.json({ error: (error as Error).message }, { status: 500 });
    }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const authError = await requireAdmin();
        if (authError) return authError;

        const { id } = await params;
        await connectMongoDB();

        const body = await request.json();
        const game = await Game.findByIdAndUpdate(id, body, { new: true });
        return NextResponse.json({ game });
    } catch (error) {
        return NextResponse.json({ error: (error as Error).message }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const authError = await requireAdmin();
        if (authError) return authError;

        const { id } = await params;
        await connectMongoDB();

        const game = await Game.findByIdAndDelete(id);
        return NextResponse.json({ game });
    } catch (error) {
        return NextResponse.json({ error: (error as Error).message }, { status: 500 });
    }
}
