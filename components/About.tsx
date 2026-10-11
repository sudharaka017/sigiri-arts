const reasons = [
  { icon: "🏆", title: "Premium Quality", desc: "Top-grade materials and latest technology for every product." },
  { icon: "⚡", title: "Fast Turnaround", desc: "Quick delivery without compromising on quality. Rush orders available." },
  { icon: "💡", title: "Creative Team", desc: "Experienced designers help bring your vision to reality." },
  { icon: "💰", title: "Best Prices", desc: "Competitive pricing with bulk order discounts available." },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-[var(--bg-2)] transition-colors duration-300"
      style={{ paddingTop: "110px", paddingBottom: "120px" }}
    >
      <div className="page-container">
        {/* Centered Section Header */}
        <div className="reveal text-center flex flex-col items-center mb-16 sm:mb-20">
          <span className="text-[#CC0000] text-xs sm:text-sm font-bold tracking-[0.4em] uppercase mb-4 inline-block">
            About Us
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[var(--c-1)] tracking-tight leading-tight mb-4">
            Crafting <span className="gradient-text">Creative</span> Excellence
          </h2>
          <div className="w-24 h-1 bg-[#CC0000] rounded-full my-3" />
          <p className="text-[var(--c-3)] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mt-2">
            Sri Lanka&apos;s trusted creative printing &amp; manufacturing partner with premium quality and craftsmanship.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          {/* Left: Stats Column with Generous Spacing */}
          <div className="reveal flex-1 w-full">
            <div className="relative bg-[var(--bg-1)] border border-[#CC0000]/30 rounded-3xl p-8 sm:p-10 overflow-hidden shadow-xl">
              <div className="absolute top-4 right-6 text-9xl font-black text-[#CC0000]/5 select-none pointer-events-none">
                SA
              </div>
              
              {/* Spaced vertical stack */}
              <div className="relative z-10 flex flex-col gap-6 sm:gap-8">
                {/* 7+ Years of Excellence */}
                <div className="bg-[var(--bg-card)] border border-[var(--b-1)] hover:border-[#CC0000]/50 rounded-2xl py-8 px-6 text-center shadow-md transition-all">
                  <p className="text-6xl sm:text-7xl font-black text-[var(--c-1)] leading-none mb-3">
                    7+
                  </p>
                  <p className="text-[#CC0000] text-xs sm:text-sm font-extrabold tracking-[0.25em] uppercase mt-2">
                    Years of Excellence
                  </p>
                </div>

                {/* 500+ and 1K+ row */}
                <div className="grid grid-cols-2 gap-5 sm:gap-6">
                  <div className="bg-[var(--bg-card)] border border-[var(--b-1)] hover:border-[#CC0000]/40 rounded-2xl py-7 px-4 text-center shadow-sm transition-all">
                    <p className="text-4xl sm:text-5xl font-black text-[var(--c-1)] leading-none mb-2.5">
                      500+
                    </p>
                    <p className="text-[var(--c-3)] text-xs tracking-wider font-semibold uppercase mt-1">
                      Happy Clients
                    </p>
                  </div>
                  <div className="bg-[var(--bg-card)] border border-[var(--b-1)] hover:border-[#CC0000]/40 rounded-2xl py-7 px-4 text-center shadow-sm transition-all">
                    <p className="text-4xl sm:text-5xl font-black text-[var(--c-1)] leading-none mb-2.5">
                      1K+
                    </p>
                    <p className="text-[var(--c-3)] text-xs tracking-wider font-semibold uppercase mt-1">
                      Projects Done
                    </p>
                  </div>
                </div>

                {/* Sri Lanka's Trusted Partner */}
                <div className="bg-[var(--bg-card)] border border-[#CC0000]/40 hover:border-[#CC0000] rounded-2xl py-6 px-6 text-center shadow-sm transition-all">
                  <p className="text-[var(--c-1)] font-bold text-base sm:text-lg mb-2">
                    Sri Lanka&apos;s Trusted
                  </p>
                  <p className="text-[#CC0000] text-xs sm:text-sm font-semibold tracking-wide">
                    Creative Printing Partner
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Text & Features Column with Generous Spacing */}
          <div className="reveal reveal-delay-2 flex-1">
            <h3 className="text-2xl sm:text-3xl font-black text-[var(--c-1)] mb-4">
              Who We Are
            </h3>
            <p className="text-[var(--c-3)] text-sm sm:text-base leading-relaxed mb-3.5">
              <strong className="text-[var(--c-1)] font-bold">Sigiri Arts</strong> is a leading creative printing and manufacturing company dedicated to delivering premium quality products with a personal touch.
            </p>
            <p
              className="text-[var(--c-3)] text-sm sm:text-base leading-relaxed"
              style={{ marginBottom: "40px" }}
            >
              From digital printing and custom mugs to 3D printing and handcrafted statues, we combine technology with artistry to create products that leave a lasting impression.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6" style={{ marginTop: "10px" }}>
              {reasons.map((r) => (
                <div
                  key={r.title}
                  className="flex items-start gap-4 bg-[var(--bg-1)] border border-[var(--b-1)] hover:border-[#CC0000]/50 rounded-2xl p-6 transition-all duration-300 shadow-sm hover:shadow-md"
                >
                  <span className="text-2xl flex-shrink-0 mt-0.5">{r.icon}</span>
                  <div>
                    <p className="text-[var(--c-1)] font-semibold text-base mb-1.5">{r.title}</p>
                    <p className="text-[var(--c-3)] text-xs sm:text-sm leading-relaxed">{r.desc}</p>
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
