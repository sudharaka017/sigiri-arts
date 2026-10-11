export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[var(--bg-1)] transition-colors duration-300"
      style={{ paddingTop: "40px", paddingBottom: "100px" }}
    >
      <div className="page-container">
        {/* Contained, compact contact card with Scroll Reveal */}
        <div className="reveal max-w-3xl mx-auto bg-[var(--bg-card)] border-2 border-[var(--b-1)] hover:border-[#CC0000]/50 rounded-3xl p-7 sm:p-10 pb-9 sm:pb-11 shadow-2xl transition-all duration-300">
          {/* Header */}
          <div className="text-center mb-8 pb-6 border-b border-[var(--b-1)]">
            <span className="text-[#CC0000] text-xs font-bold tracking-[0.3em] uppercase block mb-2">
              Get In Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[var(--c-1)] mb-2">
              Contact <span className="gradient-text">Sigiri Arts</span>
            </h2>
            <p className="text-[var(--c-3)] text-sm sm:text-base">
              Digital Printing · 3D Printing · Custom Mugs · Photo Frames · Ingiriya
            </p>
          </div>

          {/* Compact Info Grid (2 Columns) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
            {/* Location */}
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[var(--bg-1)] border border-[var(--b-1)]">
              <span className="text-2xl p-2 rounded-xl bg-[#CC0000]/10 flex-shrink-0">📍</span>
              <div>
                <p className="text-xs uppercase font-bold text-[var(--c-3)] tracking-wider">Location</p>
                <p className="text-base font-bold text-[var(--c-1)] mt-0.5">Ingiriya</p>
                <p className="text-xs text-[var(--c-3)]">Sri Lanka</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[var(--bg-1)] border border-[var(--b-1)]">
              <span className="text-2xl p-2 rounded-xl bg-green-500/10 flex-shrink-0">📞</span>
              <div>
                <p className="text-xs uppercase font-bold text-[var(--c-3)] tracking-wider">Phone / Hotline</p>
                <a
                  href="tel:0779533574"
                  className="text-base font-bold text-[var(--c-1)] hover:text-[#CC0000] transition-colors mt-0.5 block"
                >
                  077 953 3574
                </a>
                <p className="text-xs text-[var(--c-3)]">Direct calls anytime</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[var(--bg-1)] border border-[var(--b-1)]">
              <span className="text-2xl p-2 rounded-xl bg-[#CC0000]/10 flex-shrink-0">📧</span>
              <div className="min-w-0">
                <p className="text-xs uppercase font-bold text-[var(--c-3)] tracking-wider">Email</p>
                <a
                  href="mailto:sigiriads1@gmail.com"
                  className="text-sm sm:text-base font-bold text-[var(--c-1)] hover:text-[#CC0000] transition-colors truncate block mt-0.5"
                >
                  sigiriads1@gmail.com
                </a>
                <p className="text-xs text-[var(--c-3)]">Send your artwork &amp; designs</p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[var(--bg-1)] border border-[var(--b-1)]">
              <span className="text-2xl p-2 rounded-xl bg-[#CC0000]/10 flex-shrink-0">🕐</span>
              <div>
                <p className="text-xs uppercase font-bold text-[var(--c-3)] tracking-wider">Opening Hours</p>
                <p className="text-sm sm:text-base font-bold text-[var(--c-1)] mt-0.5">8:00 AM – 6:30 PM</p>
                <p className="text-xs text-[var(--c-3)]">Monday to Saturday</p>
              </div>
            </div>
          </div>

          {/* Direct Action Buttons - Nicely padded inside the card */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <a
              href="https://wa.me/94779533574?text=Hi%20Sigiri%20Arts,%20I%20would%20like%20to%20inquire%20about%20your%20services"
              target="_blank"
              rel="noreferrer"
              className="flex-1 bg-green-600 hover:bg-green-500 text-white py-4 px-6 rounded-2xl font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2.5 shadow-md hover:scale-[1.02]"
            >
              <span className="text-lg">💬</span>
              <span>WhatsApp (077 953 3574)</span>
            </a>

            <a
              href="tel:0779533574"
              className="flex-1 bg-[#CC0000] hover:bg-[#FF1111] text-white py-4 px-6 rounded-2xl font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2.5 shadow-md hover:scale-[1.02]"
            >
              <span className="text-lg">📞</span>
              <span>Call 077 953 3574</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
