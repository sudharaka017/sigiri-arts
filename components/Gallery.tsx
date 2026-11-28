"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number | null;
  imageEmoji: string;
  imageUrl?: string | null;
  galleryImages?: string[];
  inStock: boolean;
  featured: boolean;
}

interface GalleryCategory {
  emoji: string;
  label: string;
  imageUrl?: string | null;
}

const DEFAULT_CATEGORIES: GalleryCategory[] = [
  { emoji: "☕", label: "Custom Mugs", imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80" },
  { emoji: "🖨️", label: "Digital Printing", imageUrl: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=600&auto=format&fit=crop&q=80" },
  { emoji: "🏠", label: "Custom Tiles", imageUrl: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=600&auto=format&fit=crop&q=80" },
  { emoji: "🖼️", label: "Photo Frames", imageUrl: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600&auto=format&fit=crop&q=80" },
  { emoji: "⚙️", label: "3D Printing", imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80" },
  { emoji: "🗿", label: "Statues", imageUrl: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80" },
  { emoji: "🎁", label: "Souvenirs", imageUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&auto=format&fit=crop&q=80" },
  { emoji: "✨", label: "Special Gifts", imageUrl: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&auto=format&fit=crop&q=80" },
];

export default function Gallery() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<GalleryCategory[]>(DEFAULT_CATEGORIES);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setProducts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));

    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setCategories(
            data.map((c: { name: string; emoji: string; imageUrl?: string | null }) => ({
              label: c.name,
              emoji: c.emoji,
              imageUrl: c.imageUrl,
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  const openCategoryModal = (catName: string) => {
    setSelectedCategory(catName);
    const catProducts = products.filter((p) => p.category === catName);
    if (catProducts.length > 0) {
      setActiveProduct(catProducts[0]);
      setSelectedImageIndex(0);
    } else {
      setActiveProduct(null);
    }
  };

  const closeModal = () => {
    setSelectedCategory(null);
    setActiveProduct(null);
    setSelectedImageIndex(0);
  };

  const currentCategoryProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : [];

  // All photos for active product
  const activePhotos = activeProduct
    ? (activeProduct.galleryImages && activeProduct.galleryImages.length > 0)
      ? activeProduct.galleryImages
      : activeProduct.imageUrl
      ? [activeProduct.imageUrl]
      : []
    : [];

  return (
    <section
      id="gallery"
      className="bg-[var(--bg-1)] transition-colors duration-300"
      style={{ paddingTop: "90px", paddingBottom: "50px" }}
    >
      <div className="page-container">
        {/* Header with Scroll Reveal */}
        <div className="reveal text-center mb-16">
          <p className="text-[#CC0000] text-sm font-bold tracking-[0.4em] uppercase mb-3">
            Our Work
          </p>
          <h2 className="text-4xl lg:text-5xl font-black text-[var(--c-1)] mb-4">
            Product <span className="gradient-text">Gallery</span>
          </h2>
          <div className="section-divider max-w-xs mx-auto mb-5" />
          <p className="text-[var(--c-3)] max-w-xl mx-auto text-base">
            Click any product category to open real product photos and sample designs.
          </p>
        </div>

        {/* Gallery Category Grid with Scroll Reveal */}
        <div className="reveal reveal-delay-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((item) => {
            const catItems = products.filter((p) => p.category === item.label);
            const firstWithImage = catItems.find((p) => p.imageUrl);
            const thumbImage = item.imageUrl || firstWithImage?.imageUrl;

            return (
              <div
                key={item.label}
                onClick={() => openCategoryModal(item.label)}
                className="relative bg-[var(--bg-card)] border-2 border-[var(--b-1)] hover:border-[#CC0000] rounded-3xl aspect-square flex flex-col items-center justify-center p-5 cursor-pointer group transition-all duration-300 card-glow overflow-hidden shadow-md hover:shadow-2xl hover:scale-105"
              >
                {/* Background image preview if available */}
                {firstWithImage?.imageUrl && (
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-20 group-hover:opacity-40 transition-opacity duration-500 scale-100 group-hover:scale-110"
                    style={{ backgroundImage: `url(${firstWithImage.imageUrl})` }}
                  />
                )}

                <div className="relative z-10 w-16 h-16 rounded-2xl bg-[#CC0000]/15 border border-[#CC0000]/30 flex items-center justify-center overflow-hidden group-hover:scale-110 group-hover:bg-[#CC0000]/25 transition-all duration-300 mb-2 shadow-inner">
                  {thumbImage ? (
                    <Image
                      src={thumbImage}
                      alt={item.label}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  ) : (
                    <span className="text-4xl">{item.emoji}</span>
                  )}
                </div>

                <p className="relative z-10 text-[var(--c-1)] text-base font-bold tracking-wider text-center group-hover:text-[#CC0000] transition-colors duration-300 leading-tight">
                  {item.label}
                </p>

                <span className="relative z-10 text-xs text-[var(--c-3)] mt-1.5 font-semibold bg-[var(--bg-2)]/90 px-3 py-1 rounded-full border border-[var(--b-1)]">
                  {catItems.length} {catItems.length === 1 ? "Product" : "Products"} · View 📸
                </span>

                <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-[#CC0000] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            );
          })}
        </div>

        <p className="text-center text-[var(--c-4)] text-sm mt-8">
          Want a custom design? Click any category above or contact us directly.
        </p>
      </div>

      {/* ─── INTERACTIVE PHOTO GALLERY LIGHTBOX MODAL ─── */}
      {selectedCategory && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-[var(--bg-card)] border-2 border-[var(--b-1)] rounded-3xl w-full max-w-5xl max-h-[92vh] overflow-hidden flex flex-col shadow-2xl relative">
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-[var(--b-1)] flex items-center justify-between bg-[var(--bg-2)]">
              <div className="flex items-center gap-3">
                <span className="text-3xl p-2 bg-[#CC0000]/10 rounded-2xl border border-[#CC0000]/20">
                  {categories.find((c) => c.label === selectedCategory)?.emoji || "🛍️"}
                </span>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-[var(--c-1)]">
                    {selectedCategory} Showcase
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--c-3)]">
                    {currentCategoryProducts.length} items available in this gallery
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="w-10 h-10 rounded-full bg-[var(--bg-1)] border border-[var(--b-1)] hover:border-[#CC0000] text-[var(--c-2)] hover:text-[#CC0000] flex items-center justify-center text-2xl font-bold transition-all"
                title="Close Gallery"
              >
                ×
              </button>
            </div>

            {/* Modal Body */}
            {currentCategoryProducts.length === 0 ? (
              <div className="p-16 text-center text-[var(--c-3)]">
                <p className="text-6xl mb-4">📭</p>
                <p className="text-lg font-bold text-[var(--c-1)]">No products in this category yet</p>
                <p className="text-sm mt-1">Products and photos added by Admin will appear here.</p>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 flex flex-col lg:flex-row gap-6">
                {/* Left: Product Selector List */}
                <div className="lg:w-1/3 flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-y-auto pb-2 lg:pb-0 shrink-0">
                  <p className="text-xs uppercase font-extrabold text-[#CC0000] tracking-wider mb-1 hidden lg:block">
                    Select Product:
                  </p>
                  {currentCategoryProducts.map((p) => {
                    const isSelected = activeProduct?.id === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setActiveProduct(p);
                          setSelectedImageIndex(0);
                        }}
                        className={`p-3.5 rounded-2xl text-left border transition-all flex items-center gap-3 shrink-0 lg:shrink ${
                          isSelected
                            ? "bg-[#CC0000]/15 border-[#CC0000] text-white shadow-md"
                            : "bg-[var(--bg-2)] border-[var(--b-1)] text-[var(--c-2)] hover:border-zinc-500"
                        }`}
                      >
                        {/* Thumbnail */}
                        <div className="w-12 h-12 rounded-xl bg-[var(--bg-3)] overflow-hidden shrink-0 flex items-center justify-center text-xl border border-[var(--b-1)]">
                          {p.imageUrl ? (
                            <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" />
                          ) : (
                            <span>{p.imageEmoji}</span>
                          )}
                        </div>

                        <div className="min-w-0">
                          <p className="font-bold text-sm text-[var(--c-1)] truncate leading-snug">
                            {p.name}
                          </p>
                          <p className="text-xs text-[#CC0000] font-black mt-0.5">
                            {p.price ? `Rs. ${p.price.toLocaleString()}` : "Custom Quote"}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Right: Active Product Photo View & Carousel */}
                {activeProduct && (
                  <div className="flex-1 flex flex-col justify-between bg-[var(--bg-2)] border border-[var(--b-1)] rounded-2xl p-4 sm:p-6">
                    {/* Main Image Display */}
                    <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] bg-black/50 rounded-2xl overflow-hidden flex items-center justify-center border border-[var(--b-1)] shadow-inner">
                      {activePhotos.length > 0 ? (
                        <Image
                          src={activePhotos[selectedImageIndex] || activePhotos[0]}
                          alt={activeProduct.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 800px"
                          className="object-contain"
                          priority
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center p-8 text-center">
                          <span className="text-7xl mb-3">{activeProduct.imageEmoji}</span>
                          <p className="text-sm text-[var(--c-3)] font-bold">No photo uploaded yet</p>
                        </div>
                      )}

                      {/* Photo counter badge */}
                      {activePhotos.length > 1 && (
                        <span className="absolute top-3 right-3 bg-black/70 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full border border-white/20">
                          {selectedImageIndex + 1} / {activePhotos.length}
                        </span>
                      )}
                    </div>

                    {/* Thumbnail Switcher (if product has multiple photos) */}
                    {activePhotos.length > 1 && (
                      <div className="flex items-center gap-2 mt-3 overflow-x-auto py-1">
                        {activePhotos.map((imgUrl, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setSelectedImageIndex(i)}
                            className={`relative w-14 h-14 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                              selectedImageIndex === i
                                ? "border-[#CC0000] scale-105 shadow-md"
                                : "border-transparent opacity-60 hover:opacity-100"
                            }`}
                          >
                            <Image
                              src={imgUrl}
                              alt={`Thumbnail ${i}`}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Product Info & Action */}
                    <div className="mt-5 pt-4 border-t border-[var(--b-1)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div>
                        <h4 className="text-xl font-bold text-[var(--c-1)]">{activeProduct.name}</h4>
                        <p className="text-xs sm:text-sm text-[var(--c-3)] mt-1 max-w-md">
                          {activeProduct.description}
                        </p>
                      </div>

                      <a
                        href={`https://wa.me/94779533574?text=Hi%20Sigiri%20Arts,%20I%20saw%20${encodeURIComponent(activeProduct.name)}%20in%20your%20Gallery%20and%20would%20like%20to%20inquire.`}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-md flex items-center gap-2 shrink-0 hover:scale-105"
                      >
                        <span>💬</span>
                        <span>Order on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
