export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  tag: string;
  description: string;
  image: string;
  alt: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: "convive-mejor",
    title: "IKEA CONVIVE MEJOR",
    category: "CONSUMO Y RETAIL",
    tag: "DIGITAL",
    description:
      "Conectamos las novedades de IKEA con una forma de jugar la vida en casa.",
    image: "/images/project-ikea.jpg",
    alt: "Campaña publicitaria editorial sobre fondo azul profundo",
  },
  {
    id: "veritran",
    title: "VERITRAN",
    category: "FINANZAS Y FINTECH",
    tag: "BRAND FOUNDATION",
    description:
      "Acompañamos a Veritran con un equipo que lleva su marca a nuevas experiencias.",
    image: "/images/project-veritran.jpg",
    alt: "Identidad de marca digital minimalista en azul cobalto",
  },
  {
    id: "astranova",
    title: "ASTRANOVA",
    category: "MEDIOS Y ENTRETENIMIENTO",
    tag: "INVESTOR READINESS",
    description:
      "Llevamos el universo de Astra Nova a una experiencia web cinematográfica.",
    image: "/images/project-astranova.jpg",
    alt: "Presentación de plataforma audiovisual en tableta sobre fondo esmeralda",
  },
  {
    id: "msbc",
    title: "MSBC",
    category: "EDUCACIÓN",
    tag: "DIGITAL RESET",
    description:
      "Conectamos la historia de la conferencia con su próximo encuentro.",
    image: "/images/project-msbc.jpg",
    alt: "Sitio web de conferencia deportiva presentado en laptop sobre fondo azul",
  },
  {
    id: "awwwards-amsterdam",
    title: "AWWWARDS AMSTERDAM",
    category: "ORGANIZACIONES",
    tag: "DIGITAL",
    description:
      "Hicimos que la experiencia de la conferencia empezara antes de llegar.",
    image: "/images/project-awwwards.jpg",
    alt: "Maqueta de aplicación móvil en tonos rojo y negro para conferencia digital",
  },
  {
    id: "tryolabs",
    title: "TRYOLABS",
    category: "TECNOLOGÍA",
    tag: "BOOST",
    description:
      "Acompañamos al equipo con diseño que evoluciona junto con el negocio.",
    image: "/images/project-tryolabs.jpg",
    alt: "Panel tecnológico oscuro con visualización de inteligencia artificial",
  },
  {
    id: "veiren",
    title: "VEIREN",
    category: "SECTOR INMOBILIARIO",
    tag: "GLOBAL LAUNCH",
    description:
      "Creamos una marca y una experiencia para encontrar nuevos lugares.",
    image: "/images/project-veiren.jpg",
    alt: "Sitio web de arquitectura contemporánea exhibido en computadora portátil",
  },
  {
    id: "andreani-globall-pack",
    title: "ANDREANI GLOBALL PACK",
    category: "MOVILIDAD Y LOGÍSTICA",
    tag: "FOUNDATION",
    description:
      "Creamos una marca para llevar los envíos de Andreani más lejos.",
    image: "/images/project-andreani.jpg",
    alt: "Contenedor logístico rojo suspendido sobre fondo blanco minimalista",
  },
];
