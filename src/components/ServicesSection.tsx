const services = [
  { num: "01", name: "Live Experiences", text: "Concerts, festivals, award nights, product launches — we design and execute live events that leave audiences breathless.", icon: "🎤" },
  { num: "02", name: "Virtual Productions", text: "Fully immersive virtual events and broadcast productions with studio-grade quality, global reach, and zero compromises.", icon: "📡" },
  { num: "03", name: "Hybrid Events", text: "The best of both worlds — seamlessly bridging physical audiences with digital participants for maximum impact and reach.", icon: "🌐" },
  { num: "04", name: "Brand Activations", text: "Interactive, unforgettable brand experiences that don't just tell your story — they make people feel it in their bones.", icon: "⚡" },
  { num: "05", name: "Corporate Events", text: "From boardroom summits to pan-India townhalls — strategic corporate experiences that drive culture, connection, and results.", icon: "🏢" },
  { num: "06", name: "Awards & Galas", text: "Prestigious ceremonies and gala dinners elevated to moments of collective celebration, crafted with theatrical precision.", icon: "🏆" },
];

const ServicesSection = () => (
  <section id="services" className="py-20 md:py-[120px] px-6 md:px-12 bg-card relative overflow-hidden">
    <div className="flex flex-col md:flex-row justify-between md:items-end mb-12 md:mb-[72px] gap-6 reveal">
      <h2 className="font-bebas text-[clamp(3rem,6vw,5.5rem)] leading-none">
        WHAT WE <span className="text-primary">DO BEST</span>
      </h2>
      <p className="max-w-[320px] text-[0.95rem] leading-[1.7] text-foreground/55">
        End-to-end event and experience solutions, crafted with precision from concept to curtain call.
      </p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5 reveal">
      {services.map((s) => (
        <div key={s.num} className="bg-background p-8 md:p-[48px_36px] relative overflow-hidden transition-colors hover:bg-[#111] cursor-none group">
          <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-primary transition-all duration-400 group-hover:w-full" />
          <div className="font-bebas text-[5rem] text-primary/[0.08] leading-none mb-4 group-hover:text-primary/[0.15] transition-colors">{s.num}</div>
          <div className="text-3xl mb-5">{s.icon}</div>
          <h3 className="font-syne text-[1.3rem] font-bold mb-3.5 tracking-[0.02em]">{s.name}</h3>
          <p className="text-[0.9rem] leading-[1.7] text-foreground/50">{s.text}</p>
        </div>
      ))}
    </div>
  </section>
);

export default ServicesSection;
