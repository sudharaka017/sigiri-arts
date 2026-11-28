"use client";
import { useEffect, useState, useMemo } from "react";
import Image from "next/image";

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number | null;
  imageEmoji: string;
  imageUrl?: string | null;
  inStock: boolean;
  featured: boolean;
}

interface CategoryItem {
  id?: number;
  name: string;
  emoji: string;
  imageUrl?: string | null;
}

const DEFAULT_CATEGORIES: CategoryItem[] = [
  { name: "All", emoji: "🌟", imageUrl: "/logo.png" },
  { name: "Custom Mugs", emoji: "☕", imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80" },
  { name: "Digital Printing", emoji: "🖨️", imageUrl: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=600&auto=format&fit=crop&q=80" },
  { name: "Custom Tiles", emoji: "🏠", imageUrl: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=600&auto=format&fit=crop&q=80" },
  { name: "Photo Frames", emoji: "🖼️", imageUrl: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600&auto=format&fit=crop&q=80" },
  { name: "3D Printing", emoji: "⚙️", imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80" },
  { name: "Statues", emoji: "🗿", imageUrl: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80" },
  { name: "Souvenirs", emoji: "🎁", imageUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&auto=format&fit=crop&q=80" },
  { name: "Special Gifts", emoji: "✨", imageUrl: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&auto=format&fit=crop&q=80" },
];

export default function Services() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<CategoryItem[]>(DEFAULT_CATEGORIES);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setProducts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));

    fetch("/api/categories")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setCategories([{ name: "All", emoji: "🌟", imageUrl: "/logo.png" }, ...data]);
        }
      })
      .catch(() => {});
  }, []);

  const getCategoryIcon = (catName: string) => {
    const found = categories.find((c) => c.name === catName);
    return found?.emoji || "🛍️";
  };

  const getCategoryPhoto = (catName: string) => {
    if (catName === "All") return "/logo.png";
    const found = categories.find((c) => c.name === catName);
    if (found?.imageUrl) return found.imageUrl;
    const prodWithImg = products.find((p) => p.category === catName && p.imageUrl);
    return prodWithImg?.imageUrl || null;
  };

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.inStock);
    if (activeCategory !== "All") {
      list = list.filter((p) => p.category === activeCategory);
    }
    return list;
  }, [products, activeCategory]);

  const handleCategorySelect = (categoryName: string) => {
    setActiveCategory(categoryName);
    setTimeout(() => {
      const el = document.getElementById("services-products-list");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 50);
  };

  const groupedCategories =
    activeCategory === "All"
      ? Array.from(new Set(filtered.map((p) => p.category)))
      : [activeCategory];

  return (
    <section id="services" className="py-24 lg:py-32 bg-[var(--bg-1)] transition-colors duration-300">
      <div className="page-container">
        {/* Section Header with Scroll Reveal */}
        <div className="reveal text-center flex flex-col items-center" style={{ marginBottom: "60px" }}>
          <span className="text-[#CC0000] text-xs sm:text-sm font-bold tracking-[0.4em] uppercase mb-4 inline-block">
            What We Offer
          </span>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[var(--c-1)] tracking-tight leading-tight mb-5">
            Our <span className="gradient-text">Services &amp; Products</span>
          </h2>

          {/* Accent red divider */}
          <div className="w-24 h-1 bg-[#CC0000] rounded-full my-4" />

          {/* Subtitle */}
          <p className="text-[var(--c-2)] text-base sm:text-lg max-w-xl mx-auto leading-relaxed mt-2 font-normal">
            Click any category below to filter our high-quality custom items.
          </p>
        </div>

        {/* ─── EXACT CATEGORY TILES (4 COLUMNS LIKE SCREENSHOT) ─── */}
        <div className="reveal reveal-delay-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6" style={{ marginBottom: "60px" }}>
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.name;
            const count =
              cat.name === "All"
                ? products.filter((p) => p.inStock).length
                : products.filter((p) => p.category === cat.name && p.inStock).length;

            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => handleCategorySelect(cat.name)}
                className={`relative p-5 sm:p-6 rounded-3xl flex flex-col items-center justify-center gap-3 transition-all duration-300 min-h-[160px] cursor-pointer text-center group ${
                  isSelected
                    ? "bg-[var(--bg-card)] border-2 border-[#CC0000] shadow-[0_0_25px_rgba(204,0,0,0.35)] scale-[1.02]"
                    : "bg-[var(--bg-card)] border border-[var(--b-1)] hover:border-[#CC0000] hover:bg-[var(--bg-3)]"
                }`}
              >
                {/* Center Photo / Icon Badge */}
                <div
                  className={`relative w-14 h-14 rounded-2xl flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-110 shadow-sm ${
                    isSelected
                      ? "bg-[#CC0000]/20 border border-[#CC0000]/40"
                      : "bg-[var(--bg-1)] border border-[var(--b-1)]"
                  }`}
                >
                  {(() => {
                    const photo = getCategoryPhoto(cat.name);
                    if (photo) {
                      return (
                        <Image
                          src={photo}
                          alt={cat.name}
                          fill
                          sizes="56px"
                          className={cat.name === "All" ? "object-contain p-2" : "object-cover"}
                        />
                      );
                    }
                    return <span className="text-3xl">{cat.emoji}</span>;
                  })()}
                </div>

                {/* Category Title */}
                <p
                  className={`text-sm sm:text-base font-bold tracking-wide transition-colors ${
                    isSelected ? "text-[#CC0000]" : "text-[var(--c-1)]"
                  }`}
                >
                  {cat.name}
                </p>

                {/* Count Pill */}
                <span
                  className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                    isSelected
                      ? "bg-[#CC0000] text-white"
                      : "bg-[var(--bg-3)] text-[var(--c-3)]"
                  }`}
                >
                  {count} {count === 1 ? "item" : "items"}
                </span>

                {/* Active Indicator Dot */}
                {isSelected && (
                  <div className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-[#CC0000] shadow-[0_0_8px_#CC0000]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-24">
            <div className="w-12 h-12 border-4 border-[#CC0000] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-[var(--c-3)] text-sm tracking-widest uppercase">Loading items...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center max-w-md mx-auto text-[var(--c-3)] bg-[var(--bg-card)] border border-[var(--b-1)] rounded-3xl p-8 shadow-sm">
            <p className="text-5xl mb-4">📭</p>
            <p className="font-bold text-xl text-[var(--c-1)] mb-2">No products found</p>
            <p className="text-sm text-[var(--c-3)] mb-6">
              No products available in this category.
            </p>
            <button
              onClick={() => setActiveCategory("All")}
              className="bg-[#CC0000] hover:bg-[#FF1111] text-white px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
            >
              Show All Products
            </button>
          </div>
        ) : (
          /* Products List */
          <div id="services-products-list" className="space-y-20 scroll-mt-24">
            {groupedCategories.map((cat) => {
              const catItems = filtered.filter((p) => p.category === cat);
              if (!catItems.length) return null;
              return (
                <div key={cat}>
                  {/* Category Header Row */}
                  <div
                    className="flex items-center gap-3.5 pb-4 border-b border-[var(--b-1)]"
                    style={{ marginBottom: "50px" }}
                  >
                    <div className="w-12 h-12 rounded-2xl overflow-hidden bg-[#CC0000]/10 border border-[#CC0000]/20 flex items-center justify-center shrink-0 shadow-sm">
                      {(() => {
                        const photo = getCategoryPhoto(cat);
                        if (photo) {
                          return (
                            <img
                              src={photo}
                              alt={cat}
                              className={`w-full h-full ${
                                cat === "All" ? "object-contain p-2" : "object-cover"
                              }`}
                              loading="lazy"
                            />
                          );
                        }
                        return <span className="text-2xl">{getCategoryIcon(cat)}</span>;
                      })()}
                    </div>
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-black text-[var(--c-1)]">
                        {cat}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--c-3)] mt-1">
                        {catItems.length} available product{catItems.length !== 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>

                  {/* ─── NEAT LEFT-ALIGNED PRODUCT CARDS GRID (MATCHING 4 COLUMNS) ─── */}
                  <div
                    className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
                    style={{ marginTop: "20px", marginBottom: "60px" }}
                  >
                    {catItems.map((product, idx) => (
                      <div
                        key={product.id}
                        className={`reveal reveal-delay-${(idx % 4) + 1} bg-[var(--bg-card)] border-2 border-[var(--b-1)] hover:border-[#CC0000] rounded-3xl p-5 flex flex-col justify-between transition-all duration-300 card-glow group shadow-md hover:shadow-2xl`}
                      >
                        <div>
                          {/* 📸 Clean Proportional Image (Strict 4:3 Aspect Ratio) */}
                          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-[var(--bg-3)] border border-[var(--b-1)] flex items-center justify-center shrink-0">
                            {product.imageUrl ? (
                              <img
                                src={product.imageUrl}
                                alt={product.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                loading="lazy"
                              />
                            ) : (
                              <div className="flex flex-col items-center justify-center p-4 text-center">
                                <span className="text-5xl mb-2">{product.imageEmoji}</span>
                                <span className="text-xs text-[var(--c-4)] font-bold uppercase">
                                  Sigiri Arts
                                </span>
                              </div>
                            )}

                            {/* Category Icon Badge Overlay */}
                            <div className="absolute top-2.5 left-2.5 w-8 h-8 rounded-xl bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-sm shadow">
                              {product.imageEmoji}
                            </div>

                            {/* Featured Badge Overlay */}
                            {product.featured && (
                              <div className="absolute top-2.5 right-2.5 bg-yellow-500 text-black text-[10px] font-black px-2 py-0.5 rounded-full shadow">
                                ⭐ Featured
                              </div>
                            )}
                          </div>

                          {/* Product Title */}
                          <h4 className="text-[var(--c-1)] font-bold text-base sm:text-lg text-center group-hover:text-[#CC0000] transition-colors leading-snug line-clamp-1 mb-2">
                            {product.name}
                          </h4>

                          {/* Product Description */}
                          <p className="text-[var(--c-3)] text-xs leading-relaxed text-center line-clamp-2 px-1 mb-5">
                            {product.description}
                          </p>
                        </div>

                        {/* Card Bottom: Price + Stock + Square Contact Button - Completely Inside Card */}
                        <div className="pt-4 border-t border-[var(--b-1)] flex flex-col items-center gap-3">
                          <div className="flex flex-col items-center text-center">
                            <p
                              className="text-[#CC0000] font-black text-2xl leading-tight"
                              style={{ fontFamily: "Arial, Helvetica, sans-serif", letterSpacing: "0.02em" }}
                            >
                              {product.price ? `Rs. ${product.price.toLocaleString()}` : <span className="text-[var(--c-3)] text-sm font-semibold">Quote</span>}
                            </p>
                            <span className="inline-flex items-center gap-1.5 text-xs text-green-500 font-semibold mt-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                              In Stock
                            </span>
                          </div>

                          {/* Wide, Square Red CONTACT US Button Inside Card */}
                          <a
                            href="#contact"
                            className="w-full bg-[#CC0000] hover:bg-[#FF1111] text-white py-3.5 px-6 rounded-none sm:rounded-sm text-xs font-black tracking-widest uppercase transition-all shadow-md hover:brightness-110 flex items-center justify-center gap-2 mt-1"
                          >
                            <span>CONTACT US</span>
                            <span>→</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Result Counter Bottom - Fixed overlap with clean dedicated spacing */}
        {!loading && filtered.length > 0 && (
          <div className="flex flex-col items-center justify-center text-center" style={{ marginTop: "70px", marginBottom: "40px" }}>
            <span className="inline-block bg-[var(--bg-2)] border border-[var(--b-1)] text-[var(--c-3)] text-xs font-bold px-5 py-2.5 rounded-full shadow-md">
              Showing <strong className="text-[var(--c-1)]">{filtered.length}</strong> product{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
