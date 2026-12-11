"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { projectsData } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

export function Projects() {
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const cards = grid.querySelectorAll(".project-card");
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      gsap.from(cards, {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: grid,
          start: "top 86%",
          once: true,
        },
      });
    }, grid);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="proyectos"
      aria-labelledby="projects-heading"
      className="pt-14 md:pt-24 pb-12 md:pb-16"
    >
      <Container>
        <SectionHeading
          id="projects-heading"
          primary="Proyectos"
          firstLineSecondary="Lo"
          secondaryLines={["que construimos."]}
          description="Marcas, experiencias digitales y contenidos que creamos para responder a desafíos distintos."
          descriptionMaxWidth="max-w-[460px]"
        />

        <div
          ref={gridRef}
          className="mt-14 md:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-x-5 sm:gap-x-7 gap-y-10 md:gap-y-12"
        >
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-14 md:mt-20 flex justify-center">
          <AnimatedLink href="#contacto">VER TODOS LOS PROYECTOS</AnimatedLink>
        </div>
      </Container>
    </section>
  );
}
