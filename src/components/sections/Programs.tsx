import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProgramCard } from "@/components/ui/ProgramCard";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { Reveal } from "@/components/animations/Reveal";
import { programsData } from "@/data/programs";

export function Programs() {
  return (
    <section
      id="programas"
      aria-labelledby="programs-heading"
      className="pt-14 md:pt-24 pb-24 md:pb-32"
    >
      <Container>
        <SectionHeading
          id="programs-heading"
          primary="Programas"
          secondaryLines={["Empezamos por el", "desafío."]}
          description="Cuando el desafío va más allá de un servicio, reunimos las disciplinas necesarias en un programa pensado para ese momento de crecimiento o cambio."
          descriptionMaxWidth="max-w-[520px]"
        />

        <div className="mt-14 md:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-7">
          {programsData.map((program, idx) => (
            <Reveal key={program.id} delay={idx * 0.08}>
              <ProgramCard program={program} />
            </Reveal>
          ))}
        </div>

        <div className="mt-14 md:mt-20 flex justify-center">
          <AnimatedLink href="#contacto">VER TODOS LOS PROGRAMAS</AnimatedLink>
        </div>
      </Container>
    </section>
  );
}
