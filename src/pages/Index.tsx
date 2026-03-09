import { useEffect } from "react";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MarqueeBand from "@/components/MarqueeBand";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import WorkSection from "@/components/WorkSection";
import ClientsSection from "@/components/ClientsSection";
import ApproachSection from "@/components/ApproachSection";
import QuoteBand from "@/components/QuoteBand";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";

const Index = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <CustomCursor />
      <Navbar />
      <HeroSection />
      <MarqueeBand />
      <AboutSection />
      <ServicesSection />
      <WorkSection />
      {/* <ClientsSection /> */}
      <ApproachSection />
      <QuoteBand />
      <LocationSection />
      <Footer />
      <a
        href="#"
        className="fixed top-1/2 -right-14 -translate-y-1/2 rotate-90 bg-accent text-accent-foreground font-space text-[0.65rem] tracking-[0.2em] uppercase px-5 py-2.5 no-underline z-50 hover:-right-[52px] hover:bg-[#ff5a40] transition-all cursor-none hidden md:block"
      >
        Download Profile
      </a>
    </>
  );
};

export default Index;
