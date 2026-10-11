import Hero from "@/components/Hero";
import ShowcaseCarousel from "@/components/ShowcaseCarousel";
import Services from "@/components/Services";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <ShowcaseCarousel />
      <Services />
      <About />
      {/* ── Visual Separation between About and Gallery ── */}
      <div className="w-full bg-[var(--bg-1)] py-10 flex items-center justify-center">
        <div className="section-divider max-w-4xl mx-auto" />
      </div>
      <Gallery />
      <Contact />
    </>
  );
}
