import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    // Optionally save to MongoDB if connected
    try {
      const db = await connectToDatabase();
      if (db) {
        const { default: mongoose } = await import("mongoose");
        const contactSchema = new mongoose.Schema({
          name: String, email: String, subject: String, message: String,
          createdAt: { type: Date, default: Date.now },
        });
        const Contact = mongoose.models.Contact || mongoose.model("Contact", contactSchema);
        await Contact.create({ name, email, subject, message });
      }
    } catch (dbErr) {
      console.error("DB save failed (non-fatal):", dbErr.message);
    }

    return NextResponse.json({ success: true, message: "Message received!" }, { status: 200 });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
