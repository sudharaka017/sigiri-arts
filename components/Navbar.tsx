"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "@/components/ThemeProvider";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { theme, toggle } = useTheme();
  const menuRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  // Close mobile menu on outside click or escape key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        menuOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        hamburgerRef.current &&
        !hamburgerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("touchstart", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // ScrollSpy: Detect which section is currently in view
      const sections = ["home", "services", "gallery", "about", "contact"];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 animate-nav-drop">
      {/* Topmost edge container with glassmorphic navbar & dynamic border transition */}
      <nav
        className={`w-full transition-all duration-500 border-b ${
          scrolled
            ? "bg-[var(--bg-1)]/95 backdrop-blur-2xl border-[#CC0000]/40 shadow-[0_12px_35px_rgba(0,0,0,0.6)] py-3 sm:py-3.5"
            : "bg-[var(--bg-1)]/80 backdrop-blur-md border-[var(--b-1)] py-4.5 sm:py-5"
        }`}
      >
        {/* Main Bar Container */}
        <div className="max-w-[1450px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          {/* Brand Logo & Name */}
          <Link
            href="/"
            onClick={(e) => {
              if (window.location.pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
                window.history.pushState(null, "", "/");
              }
            }}
            className="flex items-center gap-2.5 sm:gap-3.5 group shrink-0 cursor-pointer"
            title="Go to Home"
          >
            <div className="relative shrink-0">
              <div className="absolute -inset-1.5 bg-[#CC0000]/30 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-125" />
              <Image
                src="/logo.png"
                alt="Sigiri Arts"
                width={48}
                height={48}
                className="w-10 h-10 sm:w-12 sm:h-12 relative object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="text-white font-black text-sm sm:text-base md:text-lg tracking-wider leading-none group-hover:text-[#CC0000] transition-colors whitespace-nowrap">
                  SIGIRI ARTS
                </span>
                <span className="inline-block w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#CC0000] animate-ping shrink-0" />
              </div>
              <p className="text-[#CC0000] text-[9px] sm:text-[10px] md:text-[11px] font-extrabold tracking-[0.3em] uppercase leading-none mt-1 sm:mt-1.5">
                INGIRIYA
              </p>
            </div>
          </Link>

          {/* Desktop Navigation - Clean, Seamless & No Square Box */}
          <div className="hidden lg:flex items-center gap-8 xl:gap-10">
            {/* Nav Links with Crisp White Text */}
            <div className="flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace("#", "");
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-4 py-2 text-sm font-bold tracking-wider uppercase transition-all duration-200 whitespace-nowrap ${
                      isActive
                        ? "text-white"
                        : "text-white/80 hover:text-white hover:scale-105"
                    }`}
                  >
                    {link.label}
                    {isActive ? (
                      <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#CC0000] rounded-full shadow-[0_0_8px_#CC0000]" />
                    ) : (
                      <span className="absolute bottom-0 left-1/2 right-1/2 h-[2px] bg-white/40 rounded-full transition-all duration-200 group-hover:left-3 group-hover:right-3" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Actions group */}
            <div className="flex items-center gap-3.5 xl:gap-4">
              {/* WhatsApp Button */}
              <a
                href="https://wa.me/94779533574?text=Hi%20Sigiri%20Arts"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-green-500/15 hover:bg-green-600 text-green-400 hover:text-white border border-green-500/30 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all shadow-sm group whitespace-nowrap hover:shadow-[0_0_15px_rgba(34,197,94,0.4)]"
                title="Chat on WhatsApp"
              >
                <span className="text-base group-hover:scale-110 transition-transform">💬</span>
                <span className="tracking-wide">077 953 3574</span>
              </a>

              {/* Contact Button */}
              <Link
                href="#contact"
                className="relative overflow-hidden bg-gradient-to-r from-[#CC0000] to-[#E60000] hover:from-[#E60000] hover:to-[#FF1111] text-white px-6 py-2 text-xs sm:text-sm font-black tracking-widest uppercase transition-all rounded-full shadow-[0_0_15px_rgba(204,0,0,0.4)] hover:shadow-[0_0_25px_rgba(204,0,0,0.7)] hover:scale-105 whitespace-nowrap"
              >
                <span className="animate-shimmer pointer-events-none" />
                <span className="relative z-10">CONTACT</span>
              </Link>
            </div>
          </div>

          {/* Right Action: Theme Switcher & Mobile Hamburger */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {/* Theme Toggle Button */}
            <button
              onClick={toggle}
              title="Toggle Light/Dark Theme"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[var(--b-1)] bg-[var(--bg-2)] hover:border-[#CC0000] text-[var(--c-2)] hover:text-[#CC0000] transition-all flex items-center justify-center text-sm shadow-sm hover:rotate-45"
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              ref={hamburgerRef}
              className="lg:hidden text-[var(--c-1)] hover:text-[#CC0000] p-2.5 rounded-xl border border-[var(--b-1)] bg-[var(--bg-2)] transition-colors cursor-pointer"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle Menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Ambient bottom animated glow line */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#CC0000]/50 to-transparent" />
      </nav>

      {/* Mobile Menu Backdrop & Dropdown */}
      {menuOpen && (
        <>
          {/* Backdrop Overlay for outside click */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden animate-in fade-in duration-200"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          {/* Mobile Menu Dropdown */}
          <div
            ref={menuRef}
            className="relative z-50 lg:hidden w-full px-4 sm:px-6 pt-3 pb-6 animate-in slide-in-from-top duration-300"
          >
          <div className="bg-[var(--bg-2)]/98 backdrop-blur-2xl border-2 border-[var(--b-1)] rounded-3xl p-5 sm:p-6 shadow-2xl max-w-lg mx-auto flex flex-col gap-3.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`py-3.5 px-5 rounded-2xl text-xs sm:text-sm font-black tracking-wider uppercase transition-all duration-200 flex items-center justify-between ${
                    isActive
                      ? "bg-[#CC0000] text-white shadow-md shadow-red-600/30 scale-[1.01]"
                      : "text-white hover:bg-[var(--bg-3)] hover:text-[#CC0000]"
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`w-2.5 h-2.5 rounded-full transition-colors ${
                        isActive ? "bg-white" : "bg-[#CC0000]"
                      }`}
                    />
                    {link.label}
                  </span>
                  <span className={isActive ? "text-white" : "text-[#CC0000]"}>→</span>
                </Link>
              );
            })}

            <div className="pt-4 mt-2 border-t border-[var(--b-1)] flex items-center justify-between gap-3.5">
              <a
                href="https://wa.me/94779533574?text=Hi%20Sigiri%20Arts"
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-green-500/10 hover:bg-green-600 text-green-500 hover:text-white border border-green-500/30 py-3 px-3 rounded-xl text-xs font-bold transition-all shadow-sm"
              >
                <span>💬</span>
                <span>077 953 3574</span>
              </a>
              <Link
                href="#contact"
                className="flex-1 text-center bg-[#CC0000] hover:bg-[#FF1111] text-white py-3 px-4 rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-md shadow-red-600/20"
                onClick={() => setMenuOpen(false)}
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
        </>
      )}
    </header>
  );
}
