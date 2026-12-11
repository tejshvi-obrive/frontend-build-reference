export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "branding",
    title: "Branding",
    description:
      "Creamos marcas memorables. Definimos qué hace única a tu marca y lo llevamos a su estrategia e identidad. Creamos un sistema visual y verbal coherente para que cada punto de contacto exprese quién sos y hacia dónde querés crecer.",
    image: "/images/service-branding.jpg",
    alt: "Presentación minimalista de identidad y empaque sobre fondo claro",
  },
  {
    id: "digital",
    title: "Digital",
    description:
      "Hacemos simple lo digital. Diseñamos y desarrollamos sitios web y experiencias digitales que conectan los objetivos de tu negocio con las necesidades de las personas. Combinamos diseño y tecnología para crear plataformas fáciles de usar y preparadas para crecer.",
    image: "/images/service-digital.jpg",
    alt: "Computadora portátil en estudio con iluminación cálida mostrando interfaz digital",
  },
  {
    id: "labs",
    title: "Labs",
    description:
      "Damos vida a las ideas. Combinamos producción audiovisual, animación, CGI, IA y tecnología creativa para explorar nuevas formas de contar. Transformamos ideas en contenidos y experiencias que expresan el universo de tu marca.",
    image: "/images/service-labs.jpg",
    alt: "Composición visual tecnológica en tonos azul profundo y luz ambiental",
  },
  {
    id: "boost",
    title: "Boost",
    description:
      "Impulsamos la evolución. Nos integramos a tu equipo para acompañar nuevas necesidades de marca, contenido y producto. Combinamos estrategia, diseño, desarrollo y soporte continuo para implementar mejoras y dar forma a nuevas ideas, con el contexto y la continuidad de trabajar juntos.",
    image: "/images/service-boost.jpg",
    alt: "Campaña digital creativa con gradientes azules y violetas",
  },
];
