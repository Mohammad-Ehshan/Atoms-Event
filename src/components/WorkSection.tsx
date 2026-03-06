"use client";

import { useEffect } from "react";

const Experience = [
  {
    title: "Common University Entrance Test (CUET-UG)",
    description:
      "Provided trained staff for candidate guidance, queue management, biometric coordination, and overall examination shift support.",
    icon: "🎓",
    bg: "linear-gradient(135deg, #1a1a2e, #16213e)",
  },
  {
    title: "Recent AI Summit (Delhi NCR)",
    description:
      "Deployed volunteers for large-scale crowd management, entry regulation, attendee guidance, and smooth movement coordination throughout the event.",
    icon: "🤖",
    bg: "linear-gradient(135deg, #0a1a0a, #1a2e1a)",
  },
  {
    title: "SEMICON India 2025 – Yashobhoomi Convention Centre",
    description:
      "Handled structured attendee management, operational coordination, and systematic crowd flow.",
    icon: "🔬",
    bg: "linear-gradient(135deg, #1a1a0a, #2e2e1a)",
  },
  {
    title: "Corporate & Promotional Events",
    description:
      "Supported promotional campaigns for Zomato and the Deloitte Family Day event, managing guest handling, registration support, and on-ground coordination.",
    icon: "🏢",
    bg: "linear-gradient(135deg, #1a0a1a, #2e1a2e)",
  },
];

export default function WorkSection() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Hero */}
      <section
        id="work"
        className="min-h-[60vh] flex flex-col justify-end px-6 md:px-12 pb-16 relative overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 60% at 70% 40%, hsl(72 100% 50% / 0.07) 0%, transparent 70%), radial-gradient(ellipse 40% 50% at 20% 80%, hsl(8 100% 56% / 0.06) 0%, transparent 60%), hsl(0 0% 2%)",
          }}
        />

        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        <p
          className="font-space text-[0.75rem] tracking-[0.35em] text-primary uppercase mb-6 relative z-[1] opacity-0"
          style={{ animation: "fadeUp 0.8s ease 0.3s forwards" }}
        >
          Our Track Record
        </p>

        <h1
          className="font-bebas text-[clamp(4rem,12vw,10rem)] leading-[0.9] relative z-[1] opacity-0"
          style={{ animation: "fadeUp 0.9s ease 0.5s forwards" }}
        >
          OUR <span className="text-primary">EXPERIENCE</span>
        </h1>

        <p
          className="max-w-[520px] text-[1.05rem] leading-[1.65] text-foreground/60 mt-6 relative z-[1] opacity-0"
          style={{ animation: "fadeUp 1s ease 0.7s forwards" }}
        >
          Over the past 2 years, we have successfully supported major events
          and operations across India.
        </p>
      </section>

      {/* Experience Cards */}
      <section className="py-20 md:py-[120px] px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Experience.map((exp, i) => (
            <div
              key={i}
              className="relative overflow-hidden p-10 md:p-12 min-h-[280px] flex flex-col justify-end cursor-none group reveal"
              style={{ background: exp.bg }}
            >
              <div className="absolute top-8 right-8 text-[3.5rem] opacity-20 group-hover:opacity-40 transition-opacity">
                {exp.icon}
              </div>

              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-primary transition-all duration-500 group-hover:w-full" />

              <h3 className="font-bebas text-[clamp(1.6rem,2.5vw,2.2rem)] leading-[1.1] mb-4 relative z-[1]">
                {exp.title}
              </h3>

              <p className="text-[0.92rem] leading-[1.7] text-foreground/55 relative z-[1] max-w-[480px]">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}