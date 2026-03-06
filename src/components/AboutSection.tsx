const AboutSection = () => (
  <section id="about" className="py-20 md:py-[120px] px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center relative">
    <div className="hidden md:block absolute top-[60px] left-12 font-bebas text-[12rem] text-foreground/[0.02] tracking-[0.05em] pointer-events-none leading-none">ABOUT</div>

    <div className="reveal">
      <div className="font-space text-[0.7rem] tracking-[0.3em] text-primary uppercase mb-5 flex items-center gap-3">
        <span className="block w-8 h-px bg-primary" />Who We Are
      </div>
      <h2 className="font-bebas text-[clamp(2.8rem,5vw,4.5rem)] leading-none tracking-[0.02em] mb-7">
        WE ARE THE BUILDING BLOCKS OF <em className="text-primary not-italic">GREAT EXPERIENCES</em>
      </h2>
      <p className="text-[1.05rem] leading-[1.8] text-foreground/65 mb-6">
        At Atoms, we believe every event is a universe in itself — built from the smallest details, charged with energy, and designed to leave a permanent mark. From grand concerts to intimate brand activations, we engineer experiences that resonate at a fundamental level.
      </p>
      <p className="text-[1.05rem] leading-[1.8] text-foreground/65 mb-10">
        With an obsessive demand for precision and a relentless creative spirit, we push the boundaries of what events can be — combining technology, storytelling, and human connection into something truly unforgettable.
      </p>
      <a href="#services" className="inline-flex items-center gap-4 font-space text-[0.78rem] tracking-[0.2em] uppercase text-foreground no-underline border-b border-primary/40 pb-1.5 hover:text-primary hover:border-primary transition-colors group">
        Explore Our Services<span className="group-hover:translate-x-1.5 transition-transform">→</span>
      </a>
    </div>

    <div className="relative reveal">
      <div className="w-full aspect-[4/5] bg-card relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center" style={{
          background: "radial-gradient(ellipse at 30% 40%, hsl(72 100% 50% / 0.12) 0%, transparent 60%), radial-gradient(ellipse at 80% 70%, hsl(8 100% 56% / 0.1) 0%, transparent 50%), hsl(0 0% 10%)"
        }}>
          <img src="/bharatmandapam.png" alt="Atoms Logo" />
          {/* <svg className="w-[280px] h-[280px]" viewBox="0 0 200 200" style={{ animation: "atomSpin 20s linear infinite" }}>
            <ellipse cx="100" cy="100" rx="90" ry="30" fill="none" stroke="hsl(72 100% 50% / 0.3)" strokeWidth="0.5" />
            <ellipse cx="100" cy="100" rx="90" ry="30" fill="none" stroke="hsl(72 100% 50% / 0.3)" strokeWidth="0.5" transform="rotate(60 100 100)" />
            <ellipse cx="100" cy="100" rx="90" ry="30" fill="none" stroke="hsl(72 100% 50% / 0.3)" strokeWidth="0.5" transform="rotate(120 100 100)" />
            <circle cx="100" cy="100" r="6" fill="hsl(72 100% 50%)" />
            <circle cx="190" cy="100" r="3" fill="hsl(8 100% 56%)" />
            <circle cx="55" cy="78" r="3" fill="hsl(8 100% 56%)" />
            <circle cx="55" cy="122" r="3" fill="hsl(8 100% 56%)" />
          </svg> */}
        </div>
      </div>
      <div className="md:absolute static mt-6 md:mt-0 md:-bottom-6 md:-left-6 bg-primary text-primary-foreground p-6 md:px-8 flex gap-8">
        {[{ num: "10+", label: "Events" }, { num: "5+", label: "Brands" }, { num: "5k+", label: "Audience" }].map((s) => (
          <div key={s.label} className="text-center">
            <span className="font-bebas text-[2.4rem] leading-none block">{s.num}</span>
            <span className="font-space text-[0.6rem] tracking-[0.1em] uppercase opacity-70">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
