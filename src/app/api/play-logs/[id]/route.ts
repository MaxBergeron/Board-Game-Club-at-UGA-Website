import connectMongoDB from "../../../../../config/mongodb";
import PlayLog from "../../../../../models/playLogSchema"
import { NextResponse, NextRequest } from "next/server";



export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        await connectMongoDB();

        const log = await PlayLog.findById(id );

        if (!log) {
            return NextResponse.json({ message: "Activity Log not found" }, { status: 404 });
        }

        return NextResponse.json({ log });
    } catch (error) {
        return NextResponse.json({ error: (error as Error).message }, { status: 500 });
    }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        await connectMongoDB();

        const body = await request.json();
        const log = await PlayLog.findByIdAndUpdate(id, body, { returnDocument: "after" });

        if (!log) {
            return NextResponse.json({ message: "Activity Log not found" }, { status: 404 });
        }

        return NextResponse.json({ log });
    } catch (error) {
        return NextResponse.json({ error: (error as Error).message }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        await connectMongoDB();

        const log = await PlayLog.findByIdAndDelete(id);

        if (!log) {
            return NextResponse.json({ message: "Activity Log not found" }, { status: 404 });
        }

        return NextResponse.json({ log });
    } catch (error) {
        return NextResponse.json({ error: (error as Error).message }, { status: 500 });
    }
}