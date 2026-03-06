import { useMemo } from "react";

const HeroSection = () => {
  const particles = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      size: Math.random() * 6 + 2,
      left: Math.random() * 100,
      duration: Math.random() * 12 + 10,
      delay: Math.random() * 10,
      color: i % 3 === 0 ? "hsl(72 100% 50%)" : i % 3 === 1 ? "hsl(8 100% 56%)" : "hsl(36 33% 93% / 0.3)",
    }));
  }, []);

  return (
    <section className="min-h-screen flex flex-col justify-end px-6 md:px-12 pb-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0" style={{
        background: "radial-gradient(ellipse 60% 60% at 70% 40%, hsl(72 100% 50% / 0.07) 0%, transparent 70%), radial-gradient(ellipse 40% 50% at 20% 80%, hsl(8 100% 56% / 0.06) 0%, transparent 60%), hsl(0 0% 2%)"
      }} />
      {/* Grid */}
      <div className="absolute inset-0" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
        animation: "gridShift 20s linear infinite"
      }} />
      {/* Particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            background: p.color,
            animation: `float ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}

      <p className="font-space text-[0.75rem] tracking-[0.35em] text-primary uppercase mb-6 relative z-[1] opacity-0" style={{ animation: "fadeUp 0.8s ease 0.3s forwards" }}>
        Delhi NCR · India · Est. 2026
      </p>
      <h1 className="font-bebas text-[clamp(5rem,15vw,14rem)] leading-[0.9] tracking-[-0.01em] relative z-[1] opacity-0" style={{ animation: "fadeUp 0.9s ease 0.5s forwards" }}>
        LIVE.<br />
        <span className="text-primary">IMMERSIVE.</span><br />
        <span style={{ WebkitTextStroke: "1px hsl(36 33% 93%)", color: "transparent" }}>INFINITE.</span>
      </h1>
      <p className="max-w-[420px] text-[1.05rem] leading-[1.65] text-foreground/60 mt-8 relative z-[1] opacity-0" style={{ animation: "fadeUp 1s ease 0.7s forwards" }}>
        We build experiences that outlive the moment. Events, activations, and productions engineered at the atomic level of human emotion.
      </p>

      <div className="absolute bottom-10 right-6 md:right-12 flex items-center gap-3 font-space text-[0.68rem] tracking-[0.2em] text-muted-foreground uppercase z-[1]" style={{ writingMode: "vertical-rl" }}>
        <div className="w-px h-[60px]" style={{ background: "linear-gradient(to bottom, hsl(72 100% 50%), transparent)", animation: "scrollPulse 2s ease infinite" }} />
        scroll
      </div>
    </section>
  );
};

export default HeroSection;
