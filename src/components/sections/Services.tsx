import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { Reveal } from "@/components/animations/Reveal";
import { servicesData } from "@/data/services";

export function Services() {
  return (
    <section
      id="servicios"
      aria-labelledby="services-heading"
      className="pt-20 sm:pt-28 lg:pt-[148px] pb-12 md:pb-16"
    >
      <Container>
        <SectionHeading
          as="h1"
          id="services-heading"
          primary="Servicios"
          firstLineSecondary="Lo"
          secondaryLines={["que hacemos."]}
          description="Creamos marcas, experiencias digitales y contenidos, y acompañamos su evolución. Combinamos negocio, creatividad y tecnología según lo que tu proyecto necesita, desde una solución puntual hasta una colaboración continua."
          descriptionMaxWidth="max-w-[500px]"
        />

        <div className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-12 md:gap-y-14">
          {servicesData.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 0.08}>
              <ServiceCard service={service} priority={idx < 2} />
            </Reveal>
          ))}
        </div>

        <div className="mt-14 md:mt-20 flex justify-center">
          <AnimatedLink href="#contacto">
            ¿TENÉS ALGO EN MENTE? HABLEMOS
          </AnimatedLink>
        </div>
      </Container>
    </section>
  );
}
