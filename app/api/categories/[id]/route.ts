import { NextResponse } from "next/server";
import { deleteCategory } from "@/lib/db";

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

    const catId = parseInt(id, 10);
    const success = deleteCategory(catId);

    if (!success) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Category deleted" });
  } catch {
    return NextResponse.json({ error: "Failed to delete category" }, { status: 500 });
  }
}
