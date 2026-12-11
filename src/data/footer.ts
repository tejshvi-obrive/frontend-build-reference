export interface FooterNavColumn {
  heading: string;
  links: Array<{
    label: string;
    href: string;
    highlightSlash?: boolean;
  }>;
}

export const footerNavColumns: FooterNavColumn[] = [
  {
    heading: "Nosotros",
    links: [
      { label: "INICIO", href: "#servicios" },
      { label: "PROYECTOS", href: "#proyectos" },
      { label: "MÉTODO", href: "#metodo" },
      { label: "ESTUDIO", href: "#clientes" },
      { label: "CONTACTO", href: "#contacto" },
    ],
  },
  {
    heading: "Servicios",
    links: [
      { label: "VER TODOS", href: "#servicios", highlightSlash: true },
      { label: "BRANDING", href: "#servicios" },
      { label: "DIGITAL", href: "#servicios" },
      { label: "LABS", href: "#servicios" },
      { label: "BOOST", href: "#servicios" },
    ],
  },
  {
    heading: "Programas",
    links: [
      { label: "VER TODOS", href: "#programas" },
      { label: "FOUNDATION", href: "#programas" },
      { label: "INVESTOR READINESS", href: "#programas" },
      { label: "GLOBAL LAUNCH", href: "#programas" },
      { label: "DIGITAL RESET", href: "#programas" },
      { label: "PRODUCT DISCOVERY", href: "#programas" },
    ],
  },
  {
    heading: "Explorar",
    links: [
      { label: "IMPACTO", href: "#estadisticas" },
      { label: "PREMIOS", href: "#proyectos" },
      { label: "ARCHIVO", href: "#proyectos" },
    ],
  },
  {
    heading: "Conocer",
    links: [
      { label: "IDEAS", href: "#metodo" },
      { label: "TESTIMONIOS", href: "#clientes" },
      { label: "FAQ'S", href: "#programas" },
      { label: "CLIENTES", href: "#clientes" },
      { label: "SUMATE", href: "#contacto" },
    ],
  },
];
