"use client";
import { useEffect, useState, useRef, useCallback } from "react";

export interface HomeImageItem {
  id: number;
  title: string;
  subtitle?: string;
  imageUrl: string;
  createdAt?: string;
}

const DEFAULT_ITEMS: HomeImageItem[] = [
  {
    id: 1,
    title: "Global Innovation Award",
    subtitle: "Leadership Excellence 2024",
    imageUrl: "/trophies/trophy-1.jpg",
  },
  {
    id: 2,
    title: "Corporate Partner Award",
    subtitle: "Elite Innovations 2024",
    imageUrl: "/trophies/trophy-2.jpg",
  },
  {
    id: 3,
    title: "Channel Excellence Recognition",
    subtitle: "Outstanding Partner Achievement",
    imageUrl: "/trophies/trophy-3.jpg",
  },
  {
    id: 4,
    title: "01st Champion Excellence Award",
    subtitle: "Annual Corporate Gala 2024",
    imageUrl: "/trophies/trophy-4.jpg",
  },
  {
    id: 5,
    title: "Annual Achievement Award",
    subtitle: "Star Leadership Trophy 2024",
    imageUrl: "/trophies/trophy-5.jpg",
  },
  {
    id: 6,
    title: "Sigiri Global Innovation Trophy",
    subtitle: "Master Craftsmanship Award 2024",
    imageUrl: "/trophies/trophy-6.jpg",
  },
];

export default function ShowcaseCarousel() {
  const [items, setItems] = useState<HomeImageItem[]>(DEFAULT_ITEMS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [visibleCount, setVisibleCount] = useState(4);
  const touchStartX = useRef<number | null>(null);

  // Responsive visible count
  const updateVisibleCount = useCallback(() => {
    if (typeof window === "undefined") return;
    if (window.innerWidth < 640) {
      setVisibleCount(1);
    } else if (window.innerWidth < 1024) {
      setVisibleCount(2);
    } else {
      setVisibleCount(4);
    }
  }, []);

  useEffect(() => {
    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, [updateVisibleCount]);

  // Fetch dynamic items from API
  const fetchItems = async () => {
    try {
      const res = await fetch("/api/home-images");
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setItems(data);
        }
      }
    } catch {
      // Keep default items on error
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const totalItems = items.length;
  const maxIndex = Math.max(0, totalItems - visibleCount);

  // Ensure index stays in valid range when resized or items change
  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [currentIndex, maxIndex]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  // Auto-slide every 4 seconds
  useEffect(() => {
    if (isPaused || totalItems <= visibleCount) return;
    const timer = setInterval(() => {
      handleNext();
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, totalItems, visibleCount, handleNext]);

  return (
    <section
      id="showcase"
      className="bg-[#0e0e10] text-white transition-colors duration-300 relative overflow-hidden select-none"
      style={{ paddingTop: "80px", paddingBottom: "90px" }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#CC0000]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-[#CC0000]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="page-container relative z-10">
        {/* Section Header */}
        <div className="text-center flex flex-col items-center mb-8">
          <span className="text-[#CC0000] text-xs sm:text-sm font-bold tracking-[0.4em] uppercase mb-3 inline-block">
            Craftsmanship & Honors
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-3">
            Signature <span className="gradient-text">Showcase</span>
          </h2>
          <div className="w-16 h-1 bg-[#CC0000] rounded-full my-3" />
          <p className="text-[#a0a0a5] text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
            Exclusive awards, custom trophies, and premium creations crafted for our valued clients.
          </p>
        </div>

        {/* ─── TOP PAGINATION DOTS (EXACTLY MATCHING USER SCREENSHOT) ─── */}
        {totalItems > 1 && (
          <div
            className="flex items-center justify-center gap-3"
            style={{ marginTop: "40px", marginBottom: "55px" }}
          >
            {items.map((_, idx) => {
              // Highlight the dot corresponding to current visible start index
              const isCurrent = idx === currentIndex;
              const isVisibleInWindow =
                idx >= currentIndex && idx < currentIndex + visibleCount;

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIndex(Math.min(idx, maxIndex))}
                  className={`w-3.5 h-3.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? "bg-white ring-2 ring-white scale-110 shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                      : isVisibleInWindow
                      ? "border border-white/90 bg-white/40"
                      : "border border-white/40 bg-transparent hover:border-white/80"
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              );
            })}
          </div>
        )}

        {/* ─── CAROUSEL TRACK WITH LEFT/RIGHT ARROWS ─── */}
        <div className="relative group/carousel px-2 sm:px-6">
          {/* Left Arrow Button */}
          {totalItems > visibleCount && (
            <button
              type="button"
              onClick={handlePrev}
              className="absolute -left-2 sm:left-0 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/70 hover:bg-[#CC0000] border border-white/20 text-white flex items-center justify-center text-xl transition-all shadow-2xl hover:scale-110 cursor-pointer backdrop-blur-sm"
              aria-label="Previous Slide"
            >
              ❮
            </button>
          )}

          {/* Right Arrow Button */}
          {totalItems > visibleCount && (
            <button
              type="button"
              onClick={handleNext}
              className="absolute -right-2 sm:right-0 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/70 hover:bg-[#CC0000] border border-white/20 text-white flex items-center justify-center text-xl transition-all shadow-2xl hover:scale-110 cursor-pointer backdrop-blur-sm"
              aria-label="Next Slide"
            >
              ❯
            </button>
          )}

          {/* Cards Track Container */}
          <div
            className="overflow-hidden py-4"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const diff = touchStartX.current - e.changedTouches[0].clientX;
              if (diff > 50) handleNext();
              if (diff < -50) handlePrev();
              touchStartX.current = null;
            }}
          >
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${(currentIndex * 100) / visibleCount}%)`,
              }}
            >
              {items.map((item) => (
                <div
                  key={item.id}
                  className="px-3 shrink-0"
                  style={{ width: `${100 / visibleCount}%` }}
                >
                  <div className="flex flex-col items-center justify-between text-center p-3 sm:p-4 group/card transition-all duration-300">
                    {/* Trophy Award Presentation (Clean transparent/dark background like screenshot) */}
                    <div className="relative w-full aspect-[3/4] max-h-[340px] rounded-2xl overflow-hidden mb-4 flex items-center justify-center">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-contain drop-shadow-[0_15px_25px_rgba(0,0,0,0.8)] group-hover/card:scale-108 transition-transform duration-500"
                        loading="lazy"
                        onError={(e) => {
                          // Fallback to trophy-1 if image link fails
                          (e.target as HTMLImageElement).src = "/trophies/trophy-1.jpg";
                        }}
                      />
                    </div>

                    {/* Trophy Title (Centered bold white matching user screenshot) */}
                    <div className="w-full px-2">
                      <h4 className="text-white font-bold text-sm sm:text-base leading-snug group-hover/card:text-[#CC0000] transition-colors line-clamp-2">
                        {item.title}
                      </h4>
                      {item.subtitle && (
                        <p className="text-[#88888e] text-xs mt-1.5 line-clamp-1">
                          {item.subtitle}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
