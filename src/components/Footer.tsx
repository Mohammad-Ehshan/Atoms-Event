const Footer = () => (
  <footer className="bg-[#030303] border-t border-foreground/[0.07] px-6 md:px-12 pt-16 pb-10">
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr] gap-8 md:gap-12 mb-16">
      <div>
        <div className="font-bebas text-[3rem] tracking-[0.1em] mb-4">ATOM<span className="text-primary">S</span></div>
        <p className="text-[0.9rem] leading-[1.7] text-foreground/45 max-w-[260px] mb-7">
          Live. Immersive. Infinite. We build experiences that outlive the moment — engineered at the atomic level of emotion.
        </p>
        <div className="flex gap-3">
          {["IG", "LI", "YT", "TW"].map((s) => (
            <a key={s} href="#" className="w-10 h-10 border border-foreground/[0.12] flex items-center justify-center text-[0.8rem] text-foreground/50 font-space font-bold no-underline hover:border-primary hover:text-primary hover:bg-primary/[0.05] transition-all cursor-none">
              {s}
            </a>
          ))}
        </div>
      </div>
      {[
        { title: "Services", links: ["Live Experiences", "Virtual Productions", "Hybrid Events", "Brand Activations", "Corporate Events", "Awards & Galas"] },
        { title: "Company", links: ["About Atoms", "Our Process", "Portfolio", "Clients", "Careers", "Press"] },
        { title: "Connect", links: ["Contact Us", "Get a Quote", "Download Profile", "Newsletter", "Instagram", "LinkedIn"] },
      ].map((col) => (
        <div key={col.title}>
          <div className="font-space text-[0.65rem] tracking-[0.25em] uppercase text-primary mb-5">{col.title}</div>
          <ul className="list-none flex flex-col gap-2.5">
            {col.links.map((l) => (
              <li key={l}><a href="#" className="text-[0.9rem] text-foreground/50 no-underline hover:text-foreground transition-colors">{l}</a></li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-foreground/[0.06] gap-4">
      <span className="font-space text-[0.65rem] tracking-[0.1em] text-foreground/25 uppercase">© 2026 Atoms Entertainment & Media Pvt. Ltd. All Rights Reserved.</span>
      <span className="bg-primary text-primary-foreground font-space text-[0.6rem] tracking-[0.15em] uppercase px-3.5 py-1.5 font-bold">Delhi NCR, India</span>
    </div>
  </footer>
);

export default Footer;
