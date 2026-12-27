import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import { projects } from "../../utils/contant";
import ProjectCard from "./ProjectCard";

gsap.registerPlugin(ScrollTrigger);

const ProjectsGrid = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (el) {
      gsap.fromTo(
        el.querySelectorAll(".project-card"),
        { autoAlpha: 0, y: 50, scale: 0.95 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
          },
          onComplete: () => {
            el.querySelectorAll(".project-card").forEach((card) => {
              gsap.fromTo(
                card.querySelectorAll(".tech-badge"),
                { opacity: 0, y: 10 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.5,
                  stagger: 0.1,
                  ease: "power2.out",
                }
              );
            });
          },
        }
      );
    }
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-20 px-7 md:px-30">
      <div className="max-w-6xl mx-auto">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={i} project={project} cardBgClass="bg-surface" />
          ))}
        </div>

        <div className="mt-10 grid place-items-center">
          <Link
            to="https://github.com/Adeleyeshina/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 rounded-lg bg-brand text-white font-semibold shadow-md hover:scale-105 transition-transform"
          >
            View More Projects & Code on GitHub
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectsGrid;
