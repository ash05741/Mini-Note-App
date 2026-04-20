import { connectMongoDB } from "@/app/lib/mongoose";
import Note from "@/app/models/note";
import { NextResponse } from "next/server";

export async function PUT(request) {
    try {
        // BULLETPROOF FIX: Grab the ID directly from the URL path instead of params
        const id = request.nextUrl.pathname.split('/').pop();

        const { title, description } = await request.json();

        console.log("🔥 ATTEMPTING TO UPDATE ID:", id);

        await connectMongoDB();
        await Note.findByIdAndUpdate(id, { title, description });

        console.log("✅ UPDATE SUCCESSFUL");
        return NextResponse.json({ message: "Note updated" }, { status: 200 });
    } catch (error) {
        console.log("❌ UPDATE ERROR:", error.message);
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}

export async function DELETE(request) {
    try {
        // BULLETPROOF FIX: Grab the ID directly from the URL path instead of params
        const id = request.nextUrl.pathname.split('/').pop();

        console.log("🔥 ATTEMPTING TO DELETE ID:", id);

        await connectMongoDB();
        await Note.findByIdAndDelete(id);

        console.log("✅ DELETE SUCCESSFUL");
        return NextResponse.json({ message: "Note deleted" }, { status: 200 });
    } catch (error) {
        console.log("❌ DELETE ERROR:", error.message);
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}