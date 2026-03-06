const LocationSection = () => (
  <section id="contact" className="py-20 md:py-[120px] px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
    <div className="reveal">
      <div className="font-space text-[0.7rem] tracking-[0.3em] text-primary uppercase mb-5 flex items-center gap-3">
        <span className="block w-8 h-px bg-primary" />Contact
      </div>
      <h2 className="font-bebas text-[clamp(2.5rem,4vw,4rem)] leading-[1.05] mb-7">
        LET'S BUILD SOMETHING <span className="text-primary">EXTRAORDINARY</span>
      </h2>
      <ul className="list-none flex flex-col gap-5 mb-10">
        {[
          { icon: "📍", text: "Delhi NCR, India" },
          { icon: "👤", text: "Pawan Kumar: +91 9910568726\nEhshan: +91 7290970786" },
          { icon: "✉️", text: "workwithatoms.eventcrew@gmail.com" },
        ].map((d, i) => (
          <li key={i} className="flex gap-4 items-start text-[0.95rem] leading-[1.6] text-foreground/65">
            <span className="text-primary text-[1.2rem] shrink-0 mt-0.5">{d.icon}</span>
            <span className="whitespace-pre-line">{d.text}</span>
          </li>
        ))}
      </ul>
      <a href="mailto:workwithatoms.eventcrew@gmail.com" className="font-bebas text-[1.6rem] tracking-[0.05em] text-foreground no-underline border-b-2 border-primary pb-1 hover:text-primary transition-colors inline-block">
        BREATHE IN THE EXPERIENCE
      </a>
    </div>

    <div className="bg-card h-[420px] relative overflow-hidden flex items-center justify-center reveal">
      <div className="absolute inset-0" style={{
        backgroundImage: "linear-gradient(hsl(72 100% 50% / 0.06) 1px, transparent 1px), linear-gradient(90deg, hsl(72 100% 50% / 0.06) 1px, transparent 1px)",
        backgroundSize: "40px 40px"
      }} />
      <div className="relative z-[1] flex flex-col items-center gap-2">
        <div className="w-[18px] h-[18px] bg-accent rounded-full" style={{ animation: "ping 2s ease infinite" }} />
        <div className="bg-background text-foreground px-[18px] py-2.5 font-space text-[0.7rem] tracking-[0.15em] uppercase whitespace-nowrap">
          ATOMS HQ · DELHI NCR
        </div>
      </div>
    </div>
  </section>
);

export default LocationSection;
