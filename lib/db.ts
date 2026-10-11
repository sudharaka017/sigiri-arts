import fs from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "data", "db.json");

export interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number | null;
  imageEmoji: string;
  imageUrl?: string | null;
  galleryImages?: string[]; // Multiple photos for gallery lightbox
  inStock: boolean;
  featured: boolean;
  createdAt: string;
}

export interface HomeImage {
  id: number;
  title: string;
  subtitle?: string;
  imageUrl: string;
  createdAt: string;
}

export interface Category {
  id: number;
  name: string;
  emoji: string;
  imageUrl?: string | null;
  createdAt?: string;
}

export interface DB {
  products: Product[];
  homeImages?: HomeImage[];
  categories?: Category[];
  nextId: number;
  nextHomeImageId?: number;
  nextCategoryId?: number;
}

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 1, name: "Custom Mugs", emoji: "☕", imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80" },
  { id: 2, name: "Digital Printing", emoji: "🖨️", imageUrl: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=600&auto=format&fit=crop&q=80" },
  { id: 3, name: "Custom Tiles", emoji: "🏠", imageUrl: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=600&auto=format&fit=crop&q=80" },
  { id: 4, name: "Photo Frames", emoji: "🖼️", imageUrl: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600&auto=format&fit=crop&q=80" },
  { id: 5, name: "3D Printing", emoji: "⚙️", imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80" },
  { id: 6, name: "Statues", emoji: "🗿", imageUrl: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80" },
  { id: 7, name: "Souvenirs", emoji: "🎁", imageUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&auto=format&fit=crop&q=80" },
  { id: 8, name: "Special Gifts", emoji: "✨", imageUrl: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&auto=format&fit=crop&q=80" },
];

export const DEFAULT_HOME_IMAGES: HomeImage[] = [
  {
    id: 1,
    title: "Global Innovation Award",
    subtitle: "Leadership Excellence 2024",
    imageUrl: "/trophies/trophy-1.jpg",
    createdAt: "2026-10-09T14:30:00.000Z",
  },
  {
    id: 2,
    title: "Corporate Partner Award",
    subtitle: "Elite Innovations 2024",
    imageUrl: "/trophies/trophy-2.jpg",
    createdAt: "2026-10-09T14:30:01.000Z",
  },
  {
    id: 3,
    title: "Channel Excellence Recognition",
    subtitle: "Outstanding Partner Achievement",
    imageUrl: "/trophies/trophy-3.jpg",
    createdAt: "2026-10-09T14:30:02.000Z",
  },
  {
    id: 4,
    title: "01st Champion Excellence Award",
    subtitle: "Annual Corporate Gala 2024",
    imageUrl: "/trophies/trophy-4.jpg",
    createdAt: "2026-10-09T14:30:03.000Z",
  },
  {
    id: 5,
    title: "Annual Achievement Award",
    subtitle: "Star Leadership Trophy 2024",
    imageUrl: "/trophies/trophy-5.jpg",
    createdAt: "2026-10-09T14:30:04.000Z",
  },
  {
    id: 6,
    title: "Sigiri Global Innovation Trophy",
    subtitle: "Master Craftsmanship Award 2024",
    imageUrl: "/trophies/trophy-6.jpg",
    createdAt: "2026-10-09T14:30:05.000Z",
  },
];

function ensureDB(): DB {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  if (!fs.existsSync(DB_PATH)) {
    const initial: DB = {
      nextId: 1,
      nextHomeImageId: 7,
      nextCategoryId: 9,
      products: [],
      homeImages: [...DEFAULT_HOME_IMAGES],
      categories: [...DEFAULT_CATEGORIES],
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2));
    return initial;
  }

  const parsed = JSON.parse(fs.readFileSync(DB_PATH, "utf-8")) as DB;
  let changed = false;

  if (!parsed.homeImages || parsed.homeImages.length === 0) {
    parsed.homeImages = [...DEFAULT_HOME_IMAGES];
    parsed.nextHomeImageId = 7;
    changed = true;
  }
  if (!parsed.nextHomeImageId) {
    parsed.nextHomeImageId = (parsed.homeImages.length || 0) + 1;
    changed = true;
  }

  if (!parsed.categories || parsed.categories.length === 0) {
    parsed.categories = [...DEFAULT_CATEGORIES];
    parsed.nextCategoryId = 9;
    changed = true;
  }
  if (!parsed.nextCategoryId) {
    parsed.nextCategoryId = (parsed.categories.length || 0) + 1;
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(DB_PATH, JSON.stringify(parsed, null, 2));
  }
  return parsed;
}

export function readDB(): DB {
  return ensureDB();
}

export function writeDB(db: DB): void {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const current = fs.existsSync(DB_PATH) ? JSON.parse(fs.readFileSync(DB_PATH, "utf-8")) : {};
  const merged: DB = {
    products: db.products || current.products || [],
    nextId: db.nextId || current.nextId || 1,
    homeImages: db.homeImages !== undefined ? db.homeImages : (current.homeImages && current.homeImages.length > 0 ? current.homeImages : DEFAULT_HOME_IMAGES),
    nextHomeImageId: db.nextHomeImageId || current.nextHomeImageId || 7,
    categories: db.categories !== undefined ? db.categories : (current.categories && current.categories.length > 0 ? current.categories : DEFAULT_CATEGORIES),
    nextCategoryId: db.nextCategoryId || current.nextCategoryId || 9,
  };
  fs.writeFileSync(DB_PATH, JSON.stringify(merged, null, 2));
}

export function getAllProducts(): Product[] {
  const db = readDB();
  return db.products.sort((a, b) => a.category.localeCompare(b.category));
}

export function getProduct(id: number): Product | undefined {
  const db = readDB();
  return db.products.find((p) => p.id === id);
}

export function createProduct(data: Omit<Product, "id" | "createdAt">): Product {
  const db = readDB();
  const product: Product = {
    ...data,
    imageUrl: data.imageUrl || null,
    galleryImages: data.galleryImages || (data.imageUrl ? [data.imageUrl] : []),
    id: db.nextId,
    createdAt: new Date().toISOString(),
  };
  db.products.push(product);
  db.nextId++;
  writeDB(db);
  return product;
}

export function updateProduct(id: number, data: Partial<Omit<Product, "id" | "createdAt">>): Product | null {
  const db = readDB();
  const idx = db.products.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  db.products[idx] = { ...db.products[idx], ...data };
  writeDB(db);
  return db.products[idx];
}

export function deleteProduct(id: number): boolean {
  const db = readDB();
  const idx = db.products.findIndex((p) => p.id === id);
  if (idx === -1) return false;
  db.products.splice(idx, 1);
  writeDB(db);
  return true;
}

// ─── Home Images (Awards / Showcase Carousel) ───
export function getAllHomeImages(): HomeImage[] {
  const db = readDB();
  return db.homeImages || [];
}

export function createHomeImage(data: { title: string; subtitle?: string; imageUrl: string }): HomeImage {
  const db = readDB();
  if (!db.homeImages) db.homeImages = [];
  const nextId = db.nextHomeImageId || (db.homeImages.length + 1);
  const item: HomeImage = {
    id: nextId,
    title: data.title,
    subtitle: data.subtitle || "",
    imageUrl: data.imageUrl,
    createdAt: new Date().toISOString(),
  };
  db.homeImages.push(item);
  db.nextHomeImageId = nextId + 1;
  writeDB(db);
  return item;
}

export function deleteHomeImage(id: number): boolean {
  const db = readDB();
  if (!db.homeImages) return false;
  const idx = db.homeImages.findIndex((img) => img.id === id);
  if (idx === -1) return false;
  db.homeImages.splice(idx, 1);
  writeDB(db);
  return true;
}

// ─── Categories Management ───
export function getAllCategories(): Category[] {
  const db = readDB();
  return db.categories && db.categories.length > 0 ? db.categories : DEFAULT_CATEGORIES;
}

export function createCategory(data: { name: string; emoji?: string; imageUrl?: string | null }): Category {
  const db = readDB();
  if (!db.categories) db.categories = [...DEFAULT_CATEGORIES];
  const nextId = db.nextCategoryId || (db.categories.length + 1);
  const newCat: Category = {
    id: nextId,
    name: data.name.trim(),
    emoji: data.emoji?.trim() || "🛍️",
    imageUrl: data.imageUrl?.trim() || null,
    createdAt: new Date().toISOString(),
  };
  db.categories.push(newCat);
  db.nextCategoryId = nextId + 1;
  writeDB(db);
  return newCat;
}

export function deleteCategory(id: number): boolean {
  const db = readDB();
  if (!db.categories) return false;
  const idx = db.categories.findIndex((c) => c.id === id);
  if (idx === -1) return false;
  db.categories.splice(idx, 1);
  writeDB(db);
  return true;
}


