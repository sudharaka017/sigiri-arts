import { NextRequest, NextResponse } from "next/server";
import { getAllProducts, createProduct } from "@/lib/db";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "sigiri2024";

// GET /api/products
export async function GET() {
  try {
    const products = getAllProducts();
    return NextResponse.json(products);
  } catch {
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

// POST /api/products
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, category, description, price, imageEmoji, imageUrl, galleryImages, inStock, featured, adminPassword } = body;

    if (adminPassword !== ADMIN_PASSWORD) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const product = createProduct({
      name,
      category,
      description,
      price: price ? parseFloat(price) : null,
      imageEmoji: imageEmoji || "🛍️",
      imageUrl: imageUrl || null,
      galleryImages: Array.isArray(galleryImages) ? galleryImages : (imageUrl ? [imageUrl] : []),
      inStock: inStock !== false,
      featured: featured === true,
    });

    return NextResponse.json(product, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}
