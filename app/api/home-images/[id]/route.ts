import { NextResponse } from "next/server";
import { deleteHomeImage } from "@/lib/db";

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();
    const { adminPassword } = body;

    if (adminPassword !== "sigiri2024") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const success = deleteHomeImage(Number(id));
    if (!success) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Deleted successfully" });
  } catch {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
