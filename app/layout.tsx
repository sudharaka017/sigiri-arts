import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThemeProvider from "@/components/ThemeProvider";
import ScrollObserver from "@/components/ScrollObserver";

export const metadata: Metadata = {
  title: "Sigiri Arts - Digital Printing & Creative Solutions",
  description: "Premium digital printing, mugs, tiles, photo frames, statues, souvenirs, and 3D printing.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[var(--bg-1)] text-[var(--c-2)]">
        <ThemeProvider>
          <ScrollObserver />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
