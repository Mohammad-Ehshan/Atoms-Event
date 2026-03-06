const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-[100] flex justify-between items-center px-6 py-6 md:px-12">
    
    <div className="absolute inset-0 bg-gradient-to-b from-[hsl(0_0%_2%/0.95)] to-transparent pointer-events-none" />

    <a
      href="#"
      className="relative z-[1] font-bebas text-[2.2rem] tracking-[0.15em] text-foreground no-underline"
    >
      ATOM<span className="text-primary">S</span>
    </a>

    <ul className="hidden md:flex gap-10 list-none relative z-[1]">
      {["About", "Services", "Work", "Contact"].map((item) => (
        <li key={item}>
          <a
            href={`#${item.toLowerCase()}`}
            className="font-space text-[0.72rem] tracking-[0.2em] uppercase text-foreground no-underline opacity-70 hover:opacity-100 hover:text-primary transition-all"
          >
            {item}
          </a>
        </li>
      ))}
    </ul>

    <button className="hidden md:block relative z-[1] bg-primary text-primary-foreground border-none px-7 py-2.5 font-space text-[0.72rem] tracking-[0.15em] uppercase font-bold cursor-none hover:bg-accent hover:text-accent-foreground transition-all hover:scale-[1.04]">
      Let's Create
    </button>

  </nav>
);

export default Navbar;