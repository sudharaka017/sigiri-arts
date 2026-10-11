"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const services = [
  "Custom Mugs",
  "Digital Printing",
  "Custom Tiles",
  "Photo Frames",
  "3D Printing",
  "Statues",
  "Souvenirs",
  "Special Gifts",
];

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const pathname = usePathname();
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="bg-[var(--bg-2)] border-t border-[var(--b-1)] transition-colors duration-300">
      <div className="page-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link
              href="/"
              onClick={(e) => {
                if (window.location.pathname === "/") {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                  window.history.pushState(null, "", "/");
                }
              }}
              className="flex items-center gap-3 mb-5 group cursor-pointer"
              title="Go to Home"
            >
              <Image
                src="/logo.png"
                alt="Sigiri Arts"
                width={55}
                height={55}
                className="object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <div>
                <p className="text-[var(--c-1)] group-hover:text-[#CC0000] transition-colors font-black text-lg tracking-widest">
                  SIGIRI ARTS
                </p>
                <p className="text-[#CC0000] text-xs tracking-[0.3em]">CREATIVE SOLUTIONS</p>
              </div>
            </Link>
            <p className="text-[var(--c-3)] text-sm leading-[1.8] mb-6">
              Sri Lanka&apos;s trusted creative printing &amp; 3D manufacturing partner in Ingiriya.
            </p>
            <div className="flex gap-3">
              <a
                href="https://wa.me/94779533574?text=Hi%20Sigiri%20Arts"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 bg-green-600/10 border border-green-600/30 hover:bg-green-600 text-green-500 hover:text-white rounded-lg flex items-center justify-center text-sm font-bold transition-all duration-300"
                title="WhatsApp"
              >
                💬
              </a>
              <a
                href="tel:0779533574"
                className="w-10 h-10 bg-[#CC0000]/10 border border-[#CC0000]/30 hover:bg-[#CC0000] text-[#CC0000] hover:text-white rounded-lg flex items-center justify-center text-sm font-bold transition-all duration-300"
                title="Phone"
              >
                📞
              </a>
              <a
                href="mailto:sigiriads1@gmail.com"
                className="w-10 h-10 bg-[var(--bg-3)] border border-[var(--b-1)] hover:border-[#CC0000] text-[var(--c-3)] hover:text-[#CC0000] rounded-lg flex items-center justify-center text-sm font-bold transition-all duration-300"
                title="Email"
              >
                📧
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[var(--c-1)] font-bold text-sm tracking-widest uppercase mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--c-3)] hover:text-[#CC0000] text-sm transition-colors duration-300 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-[#CC0000] rounded-full" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[var(--c-1)] font-bold text-sm tracking-widest uppercase mb-5">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="#services"
                    className="text-[var(--c-3)] hover:text-[#CC0000] text-sm transition-colors duration-300 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-[#CC0000] rounded-full" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div>
            <h4 className="text-[var(--c-1)] font-bold text-sm tracking-widest uppercase mb-5">Contact Us</h4>
            <div className="space-y-3.5 text-sm">
              <div className="flex items-start gap-2.5 text-[var(--c-3)]">
                <span className="text-base">📍</span>
                <span>Ingiriya, Sri Lanka</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-base">📞</span>
                <a href="tel:0779533574" className="text-[var(--c-1)] hover:text-[#CC0000] font-bold transition-colors">
                  077 953 3574
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-base">💬</span>
                <a
                  href="https://wa.me/94779533574"
                  target="_blank"
                  rel="noreferrer"
                  className="text-green-500 hover:underline font-semibold"
                >
                  WhatsApp: 077 953 3574
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-base">📧</span>
                <a
                  href="mailto:sigiriads1@gmail.com"
                  className="text-[var(--c-3)] hover:text-[#CC0000] transition-colors break-all text-xs"
                >
                  sigiriads1@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-[var(--b-1)] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[var(--c-4)] text-sm">
            © {year} <span className="text-[#CC0000] font-bold">Sigiri Arts</span>. All rights reserved. · Ingiriya
          </p>
          <p className="text-[var(--c-4)] text-xs">Crafted with ❤️ for Sigiri Arts</p>
        </div>
      </div>
    </footer>
  );
}
