import mongoose, { Schema } from "mongoose";

const noteSchema = new Schema(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
    },
    { timestamps: true } // This automatically generates the 'createdAt' and 'updatedAt' dates for us!
);

// This prevents Mongoose from compiling the model multiple times in Next.js development mode
const Note = mongoose.models.Note || mongoose.model("Note", noteSchema);
export default Note;