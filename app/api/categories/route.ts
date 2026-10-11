import { NextResponse } from "next/server";
import { getAllCategories, createCategory } from "@/lib/db";

export async function GET() {
  try {
    const categories = getAllCategories();
    return NextResponse.json(categories);
  } catch {
    return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, emoji, imageUrl, adminPassword } = body;

    if (adminPassword !== "sigiri2024") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json({ error: "Category name is required" }, { status: 400 });
    }

    const existing = getAllCategories();
    if (existing.some((c) => c.name.toLowerCase() === name.trim().toLowerCase())) {
      return NextResponse.json({ error: "Category already exists" }, { status: 400 });
    }

    const category = createCategory({
      name: name.trim(),
      emoji: emoji || "🛍️",
      imageUrl: imageUrl || null,
    });

    return NextResponse.json(category, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create category" }, { status: 500 });
  }
}
