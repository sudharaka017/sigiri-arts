import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "sigiri2024";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const adminPassword = formData.get("adminPassword") as string | null;

    if (adminPassword !== ADMIN_PASSWORD) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Support both single "file" and multiple "files" or repeated "file"
    const files = formData.getAll("files") as File[];
    const singleFiles = formData.getAll("file") as File[];
    const allFiles = [...files, ...singleFiles].filter(
      (f): f is File => f instanceof File && f.size > 0
    );

    if (allFiles.length === 0) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const uploadedUrls: string[] = [];

    for (let i = 0; i < allFiles.length; i++) {
      const file = allFiles[i];
      if (!file.type.startsWith("image/")) continue;

      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const originalExt = path.extname(file.name) || ".png";
      const safeBase = path.basename(file.name, originalExt).replace(/[^a-zA-Z0-9_-]/g, "_");
      const filename = `${Date.now()}_${i}_${safeBase}${originalExt}`;
      const filePath = path.join(uploadsDir, filename);

      fs.writeFileSync(filePath, buffer);
      uploadedUrls.push(`/uploads/${filename}`);
    }

    if (uploadedUrls.length === 0) {
      return NextResponse.json({ error: "Only image files are allowed" }, { status: 400 });
    }

    return NextResponse.json({
      url: uploadedUrls[0],
      urls: uploadedUrls,
      count: uploadedUrls.length,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Failed to upload image" }, { status: 500 });
  }
}
