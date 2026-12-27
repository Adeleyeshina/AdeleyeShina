import { useEffect, useRef } from "react";
import gsap from "gsap";

const ProjectHeader = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (el) {
      gsap.fromTo(
        el.querySelectorAll(".project-header-item"),
        { opacity: 0, y: -40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.3,
          ease: "power3.out",
        }
      );
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full py-10 md:py-20 px-7 md:px-20 text-center bg-background"
    >
      <h1 className="project-header-item text-4xl md:text-5xl font-bold text-brand mb-4">
        My Projects
      </h1>
      <p className="project-header-item text-lg md:text-xl text-primarytext max-w-3xl mx-auto mb-4">
        A showcase of public websites and web applications I’ve built across e-commerce,
        real estate, media, health, and engineering.
      </p>
      <p className="project-header-item text-sm md:text-base text-secondarytext max-w-3xl mx-auto">
        Beyond these public launches, I also engineer private and client systems including
        multi-role PropTech SaaS platforms with technical SEO (dynamic sitemaps, JSON-LD,
        OpenGraph), Go-powered fintech &amp; core banking APIs, retail POS &amp; inventory
        dashboards, two-way hiring platforms, B2B growth systems, and custom WordPress/LMS
        plugins (unified member portals, flexible tranche payment gateways, and QR-code event
        ticketing).
      </p>
    </section>
  );
};

export default ProjectHeader;
