const steps = [
  { num: "01", title: "Discover", text: "We start by understanding your brand, audience, and objectives at a molecular level — nothing is assumed, everything is interrogated." },
  { num: "02", title: "Conceive", text: "Our creative team distills insights into bold concepts — experiences with a clear narrative spine and emotional core." },
  { num: "03", title: "Engineer", text: "Precision production planning, tech integration, vendor coordination — every atom of the event is placed with intention." },
  { num: "04", title: "Ignite", text: "Flawless execution, live and on target. Our on-ground team ensures every moment lands exactly as designed — and then some." },
];

const ApproachSection = () => (
  <section className="py-20 md:py-[120px] px-6 md:px-12 relative">
    <div className="mb-20 reveal">
      <div className="font-space text-[0.7rem] tracking-[0.3em] text-primary uppercase mb-5 flex items-center gap-3">
        <span className="block w-8 h-px bg-primary" />Process
      </div>
      <h2 className="font-bebas text-[clamp(3rem,6vw,5.5rem)] leading-none">
        HOW WE <span className="text-primary">BUILD</span>
      </h2>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 border border-foreground/[0.07] reveal">
      {steps.map((s, i) => (
        <div key={s.num} className={`p-8 md:p-[48px_36px] relative hover:bg-primary/[0.03] transition-colors cursor-none group ${i < steps.length - 1 ? "border-b md:border-b-0 md:border-r border-foreground/[0.07]" : ""}`}>
          <div className="font-bebas text-[4rem] text-primary opacity-20 leading-none mb-4 group-hover:opacity-50 transition-opacity">{s.num}</div>
          <h3 className="font-syne text-[1.15rem] font-bold mb-3 tracking-[0.01em]">{s.title}</h3>
          <p className="text-[0.88rem] leading-[1.7] text-foreground/50">{s.text}</p>
        </div>
      ))}
    </div>
  </section>
);

export default ApproachSection;
