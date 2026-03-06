const QuoteBand = () => (
  <section className="py-16 md:py-[100px] px-6 md:px-12 bg-primary relative overflow-hidden">
    <div className="absolute -top-10 left-8 font-bebas text-[30rem] text-background/[0.06] leading-none pointer-events-none">"</div>
    <p className="font-bebas text-[clamp(2.2rem,4.5vw,4rem)] text-primary-foreground leading-[1.1] max-w-[900px] relative z-[1] tracking-[0.01em]">
      WE DON'T JUST MANAGE EVENTS — WE ENGINEER MOMENTS THAT BECOME <em className="text-accent not-italic">MEMORIES</em>, MEMORIES THAT BECOME STORIES, AND STORIES THAT <em className="text-accent not-italic">OUTLIVE THE DAY</em>.
    </p>
    <p className="mt-8 font-space text-[0.72rem] tracking-[0.2em] text-primary-foreground/50 uppercase relative z-[1]">— Atoms Philosophy</p>
  </section>
);

export default QuoteBand;
