import { NextResponse } from "next/server";
import { writeDB } from "@/lib/db";

export const SEED_PRODUCTS = [
  // Digital Printing
  {
    name: "A4 Flyer Printing",
    category: "Digital Printing",
    description: "High-quality A4 glossy flyer printing for promotions, events and businesses.",
    price: 25,
    imageEmoji: "🖨️",
    imageUrl: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    featured: true,
  },
  {
    name: "Banner Printing",
    category: "Digital Printing",
    description: "Large format vinyl banner printing with vivid colors. Custom sizes available.",
    price: 350,
    imageEmoji: "🖨️",
    imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    featured: false,
  },
  {
    name: "Sticker Printing",
    category: "Digital Printing",
    description: "Waterproof custom stickers for any shape and size. Perfect for branding.",
    price: 15,
    imageEmoji: "🖨️",
    imageUrl: "https://images.unsplash.com/photo-1572375992501-4b0892d50c69?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    featured: false,
  },

  // Custom Mugs
  {
    name: "Photo Mug (11oz)",
    category: "Custom Mugs",
    description: "Classic white ceramic mug with your custom photo or design printed permanently.",
    price: 750,
    imageEmoji: "☕",
    imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    featured: true,
  },
  {
    name: "Magic Color Changing Mug",
    category: "Custom Mugs",
    description: "Black mug that reveals your custom photo when filled with hot liquid. Amazing gift!",
    price: 1200,
    imageEmoji: "☕",
    imageUrl: "https://images.unsplash.com/photo-1577937927133-66ef06acdf18?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    featured: true,
  },
  {
    name: "Travel Mug",
    category: "Custom Mugs",
    description: "Stainless steel travel mug with custom design. Keeps drinks hot or cold for hours.",
    price: 1500,
    imageEmoji: "☕",
    imageUrl: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    featured: false,
  },

  // Custom Tiles
  {
    name: "Photo Ceramic Tile (4x4)",
    category: "Custom Tiles",
    description: "High-gloss ceramic tile with vibrant photo printing. Perfect for home decor.",
    price: 950,
    imageEmoji: "🏠",
    imageUrl: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    featured: false,
  },
  {
    name: "Wall Art Tile Set",
    category: "Custom Tiles",
    description: "Set of 4 decorative tiles forming a single beautiful image. Stunning wall art.",
    price: 3500,
    imageEmoji: "🏠",
    imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    featured: true,
  },

  // Photo Frames
  {
    name: "Wooden Photo Frame",
    category: "Photo Frames",
    description: "Premium natural wood frame with your custom photo. Available in multiple sizes.",
    price: 1200,
    imageEmoji: "🖼️",
    imageUrl: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    featured: false,
  },
  {
    name: "Acrylic Photo Frame",
    category: "Photo Frames",
    description: "Modern crystal-clear acrylic frame for a sleek contemporary look.",
    price: 1800,
    imageEmoji: "🖼️",
    imageUrl: "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    featured: true,
  },
  {
    name: "Collage Photo Frame",
    category: "Photo Frames",
    description: "Multi-photo collage frame to display your collection of precious memories.",
    price: 2200,
    imageEmoji: "🖼️",
    imageUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    featured: false,
  },

  // Statues
  {
    name: "Custom 3D Miniature Statue",
    category: "Statues",
    description: "Personalized 3D printed miniature statue of a person from photos. Unique gift!",
    price: 8500,
    imageEmoji: "🗿",
    imageUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    featured: true,
  },
  {
    name: "Resin Figurine",
    category: "Statues",
    description: "Handcrafted resin figurine with custom design and color finish.",
    price: 3500,
    imageEmoji: "🗿",
    imageUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    featured: false,
  },

  // Souvenirs
  {
    name: "Keychain (Custom)",
    category: "Souvenirs",
    description: "Personalized keychain with name, photo or logo. Perfect promotional item.",
    price: 350,
    imageEmoji: "🎁",
    imageUrl: "https://images.unsplash.com/photo-1614036417651-efe5912149d8?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    featured: false,
  },
  {
    name: "Custom Fridge Magnet",
    category: "Souvenirs",
    description: "Colorful custom fridge magnets with photos, logos or special messages.",
    price: 200,
    imageEmoji: "🎁",
    imageUrl: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    featured: false,
  },
  {
    name: "Event Souvenir Package",
    category: "Souvenirs",
    description: "Complete souvenir package for weddings, birthdays and corporate events. Bulk pricing.",
    price: null,
    imageEmoji: "🎁",
    imageUrl: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    featured: true,
  },

  // 3D Printing
  {
    name: "3D Prototype Printing",
    category: "3D Printing",
    description: "Professional FDM 3D printing for prototypes, models and concept designs.",
    price: null,
    imageEmoji: "⚙️",
    imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    featured: false,
  },
  {
    name: "Custom 3D Model",
    category: "3D Printing",
    description: "Design and print any custom 3D model. From spare parts to artistic creations.",
    price: null,
    imageEmoji: "⚙️",
    imageUrl: "https://images.unsplash.com/photo-1633493763990-2ee24a1b8d23?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    featured: true,
  },
];

export async function GET() {
  const products = SEED_PRODUCTS.map((p, i) => ({
    ...p,
    id: i + 1,
    createdAt: new Date().toISOString(),
  }));
  writeDB({ products, nextId: products.length + 1 });
  return NextResponse.json({ message: `Seeded ${products.length} products with images!` });
}
