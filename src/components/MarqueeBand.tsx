const items = ["LIVE EVENTS", "EXPERIENTIAL", "VIRTUAL PRODUCTIONS", "BRAND ACTIVATIONS", "HYBRID EXPERIENCES", "CONCERTS", "CORPORATE EVENTS", "IMMERSIVE THEATRE"];

const MarqueeBand = () => (
  <div className="bg-primary overflow-hidden py-4 border-y-2 border-background">
    <div className="flex whitespace-nowrap" style={{ animation: "marquee 18s linear infinite" }}>
      {[...items, ...items].map((item, i) => (
        <span key={i} className="font-bebas text-[1.4rem] tracking-[0.12em] text-primary-foreground px-8">
          {item}<span className="text-accent text-[1.8rem] align-middle ml-8">·</span>
        </span>
      ))}
    </div>
  </div>
);

export default MarqueeBand;
