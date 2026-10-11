import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--bg-1)]">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#CC0000]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#CC0000]/5 rounded-full blur-3xl" />

      <div className="page-container relative z-10 py-32 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-[#CC0000]/10 border border-[#CC0000]/30 px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-[#CC0000] rounded-full animate-pulse" />
              <span className="text-[#CC0000] text-sm font-medium tracking-wider uppercase">Premium Creative Services</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-black mb-5 leading-tight">
              <span className="text-[var(--c-1)]">SIGIRI</span><br />
              <span className="gradient-text">ARTS</span>
            </h1>
            <p className="text-[var(--c-2)] text-lg lg:text-xl mb-6 max-w-xl leading-[1.8] tracking-normal">
              Your one-stop destination for <span className="text-[var(--c-1)] font-semibold">premium digital printing</span>,{" "}
              <span className="text-[var(--c-1)] font-semibold">3D printing</span>, custom gifts and creative solutions.
            </p>
            <p className="text-[var(--c-3)] text-sm mb-12 max-w-lg tracking-wider leading-relaxed">
              Mugs &nbsp;•&nbsp; Tiles &nbsp;•&nbsp; Photo Frames &nbsp;•&nbsp; Statues &nbsp;•&nbsp; Souvenirs
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start mb-16">
              <Link href="#services" className="bg-[#CC0000] hover:bg-[#FF1111] text-white px-8 py-4 font-bold text-sm tracking-widest uppercase transition-all duration-300 rounded-sm red-glow hover:scale-105 text-center">
                Explore Services
              </Link>
              <Link href="#contact" className="border border-[var(--b-1)] hover:border-[#CC0000] text-[var(--c-2)] hover:text-[#CC0000] px-8 py-4 font-bold text-sm tracking-widest uppercase transition-all duration-300 rounded-sm text-center">
                Contact Us
              </Link>
            </div>
            <div className="flex gap-10 lg:gap-14 justify-center lg:justify-start border-t border-[var(--b-1)] pt-10">
              {[{value:"500+",label:"Happy Clients"},{value:"1000+",label:"Projects Done"},{value:"7+",label:"Services"}].map(s => (
                <div key={s.label} className="text-center lg:text-left">
                  <p className="text-3xl font-black text-[#CC0000] mb-2">{s.value}</p>
                  <p className="text-[var(--c-3)] text-xs tracking-widest uppercase">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <div className="relative w-full max-w-sm lg:max-w-md">
              <div className="absolute inset-0 bg-[#CC0000]/20 blur-3xl rounded-full scale-110" />
              <div className="relative bg-[var(--bg-card)] border border-[#CC0000]/30 rounded-2xl p-8 backdrop-blur-sm shadow-2xl">
                <Image src="/logo.png" alt="Sigiri Arts" width={400} height={400} className="object-contain w-full h-auto" priority />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#CC0000]/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-[#CC0000] rounded-full" />
        </div>
      </div>
    </section>
  );
}
