import Image from "next/image";
import type { ProjectItem } from "@/data/projects";

interface ProjectCardProps {
  project: ProjectItem;
}

/**
 * Portfolio project card with 1.2:1 thumbnail, subtle hover scale, and editorial metadata.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card group flex flex-col">
      <a
        href="#contacto"
        className="block focus-visible:outline-2 focus-visible:outline-[#00FFC2]"
      >
        <div className="relative aspect-[1.2/1] w-full overflow-hidden rounded-[2px] bg-[#0c0c0c]">
          <Image
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${project.image}`}
            alt={project.alt}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 44vw, 304px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
          {project.id === "astranova" ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
                ASTRANOVA
              </span>
            </div>
          ) : null}
          {project.id === "andreani-globall-pack" ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-start pl-[47%] pt-[2%]"
            >
              <div className="-skew-y-[4deg] text-left">
                <span className="block text-[5.5px] font-bold uppercase tracking-[0.14em] text-white/90">
                  ANDREANI
                </span>
                <span className="block text-[10px] font-semibold tracking-[-0.02em] text-white/95">
                  GlobAll Pack
                </span>
              </div>
            </div>
          ) : null}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 bottom-2.5 rounded-[2px] bg-black/55 px-2 py-1 text-[8px] font-medium uppercase tracking-[0.08em] text-white/85 backdrop-blur-[2px]"
          >
            {project.tag}
          </span>
        </div>

        <div className="mt-3.5">
          <h3 className="text-[11px] leading-[1.35] uppercase tracking-[0.02em]">
            <span className="font-medium text-white transition-colors duration-300 group-hover:text-[#00FFC2]">
              {project.title}
            </span>{" "}
            <span className="font-normal text-[#666666]">
              ({project.category})
            </span>
          </h3>
          <p className="mt-1 text-[11px] leading-[1.42] text-[#9E9E9E]">
            {project.description}
          </p>
        </div>
      </a>
    </article>
  );
}
