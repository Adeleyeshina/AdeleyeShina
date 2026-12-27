import { useEffect, useRef } from "react";
import gsap from "gsap";

const AboutIntro = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (el) {
      gsap.fromTo(
        el.querySelectorAll(".about-item"),
        { autoAlpha: 0, y: 40 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
        }
      );
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-background py-20 px-6 text-center"
    >
      <div className="max-w-4xl mx-auto">
        <h1 className="about-item text-3xl md:text-5xl font-bold text-brand mb-6">
          About Me
        </h1>
        <p className="about-item text-lg text-secondarytext leading-relaxed mb-6">
          Hi 👋 I’m <span className="text-primarytext font-semibold">Shina Adeleye</span>,
          a <span className="text-brand">Fullstack Software Engineer</span> with 3+ years of experience.
          I specialize in <span className="font-semibold">Next.js, React, TypeScript, Go, Node.js,
          PostgreSQL, MongoDB, and WordPress Plugin Engineering</span>, building scalable, user-focused
          digital products.
        </p>
        <p className="about-item text-lg text-secondarytext leading-relaxed">
          From multi-role PropTech SaaS platforms (with dynamic XML sitemaps, JSON-LD &amp;
          OpenGraph SEO) and Go-powered core banking &amp; mobile wallet systems to retail
          POS dashboards, two-way hiring platforms, B2B growth systems, and custom
          WordPress/LMS plugins (unified member portals, tranche payments, and QR-code event
          ticketing), I deliver production software end to end.
        </p>
      </div>
    </section>
  );
};

export default AboutIntro;
