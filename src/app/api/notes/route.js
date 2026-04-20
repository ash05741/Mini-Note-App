import { connectMongoDB } from "@/app/lib/mongoose";
import Note from "@/app/models/note";
import { NextResponse } from "next/server";

// CREATE NOTE
export async function POST(request) {
    const { title, description } = await request.json();
    await connectMongoDB();
    await Note.create({ title, description });
    return NextResponse.json({ message: "Note Created" }, { status: 201 });
}

// READ & SEARCH NOTES
export async function GET(request) {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get("query") || ""; // Grabs the search term if it exists

    await connectMongoDB();
    // Searches titles using regex (case-insensitive) and sorts newest first
    const notes = await Note.find({ title: { $regex: query, $options: "i" } }).sort({ createdAt: -1 });
    return NextResponse.json({ notes });
}