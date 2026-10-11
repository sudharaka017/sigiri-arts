import { NextResponse } from "next/server";
import { getAllHomeImages, createHomeImage } from "@/lib/db";

export async function GET() {
  const images = getAllHomeImages();
  return NextResponse.json(images);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { title, subtitle, imageUrl, adminPassword } = body;

    if (adminPassword !== "sigiri2024") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!title || !imageUrl) {
      return NextResponse.json({ error: "Title and Image are required" }, { status: 400 });
    }

    const item = createHomeImage({ title, subtitle, imageUrl });
    return NextResponse.json(item, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create home image" }, { status: 500 });
  }
}
