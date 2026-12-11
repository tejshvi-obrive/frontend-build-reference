import type { ProgramItem } from "@/data/programs";

interface ProgramCardProps {
  program: ProgramItem;
}

/**
 * Portrait 2:3 atmospheric dark emerald program card with diffused ambient light and large slash glyph.
 */
export function ProgramCard({ program }: ProgramCardProps) {
  return (
    <article className="program-card group flex flex-col">
      <a href="#contacto" className="block">
        <div
          className="relative aspect-[2/3] w-full overflow-hidden rounded-[2px] bg-[#02120d]"
          style={{
            backgroundImage: `radial-gradient(circle at ${program.glowPosition}, rgba(0, 178, 128, 0.42) 0%, rgba(2, 46, 36, 0.7) 42%, rgba(2, 12, 10, 1) 82%)`,
          }}
        >
          {/* Ambient drifting emerald light diffusion */}
          <div
            aria-hidden="true"
            className="program-ambient-glow pointer-events-none absolute -inset-6 opacity-60 transition-opacity duration-700 group-hover:opacity-100"
            style={{
              background: `radial-gradient(circle at ${program.glowPosition}, rgba(0, 255, 194, 0.24) 0%, transparent 58%)`,
            }}
          />

          {/* Subtle top/bottom vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/55"
          />

          {/* Subtle film grain texture */}
          <div
            aria-hidden="true"
            className="emerald-grain pointer-events-none absolute inset-0 opacity-60 mix-blend-overlay"
          />

          {/* Centered oversized glyph */}
          <div className="relative z-10 flex h-full w-full items-center justify-center transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <span className="text-[clamp(2.9rem,4.8vw,5.1rem)] font-medium leading-none tracking-[-0.04em] select-none">
              <span className="text-[#00FFC2]">/</span>
              <span className="text-white">{program.glyph}.</span>
            </span>
          </div>
        </div>

        <div className="mt-3.5">
          <h3 className="text-[11px] font-medium uppercase tracking-[0.04em] text-white transition-colors duration-300 group-hover:text-[#00FFC2]">
            {program.name}
          </h3>
          <p className="mt-1 text-[11px] leading-[1.4] text-[#7D7D7D]">
            {program.caption}
          </p>
        </div>
      </a>
    </article>
  );
}
