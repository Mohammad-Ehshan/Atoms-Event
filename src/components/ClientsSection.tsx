const clients = ["RELIANCE", "TATA GROUP", "HDFC BANK", "AMAZON", "SAMSUNG", "NETFLIX", "GODREJ", "MAHINDRA", "SONY", "COCA COLA", "AIRTEL", "ZOMATO", "MRF", "HYUNDAI", "BIOCON", "NESTLE", "SWIGGY", "BAJAJ"];

const ClientsSection = () => (
  <section className="py-16 md:py-20 px-6 md:px-12 bg-card relative overflow-hidden">
    <div className="text-center mb-14 reveal">
      <h2 className="font-bebas text-[3rem] tracking-[0.05em] opacity-40">BRANDS THAT TRUST ATOMS</h2>
    </div>
    <div className="grid grid-cols-3 md:grid-cols-6 gap-0.5 reveal">
      {clients.map((c) => (
        <div key={c} className="bg-foreground/[0.03] aspect-[2/1] flex items-center justify-center border border-foreground/[0.04] hover:bg-primary/[0.05] hover:border-primary/20 transition-all cursor-none group">
          <span className="font-bebas text-[1.1rem] tracking-[0.12em] text-foreground/30 group-hover:text-foreground/70 transition-colors">{c}</span>
        </div>
      ))}
    </div>
  </section>
);

export default ClientsSection;
