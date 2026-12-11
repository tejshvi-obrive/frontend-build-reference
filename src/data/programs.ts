export interface ProgramItem {
  id: string;
  glyph: string;
  name: string;
  caption: string;
  glowPosition: string;
}

export const programsData: ProgramItem[] = [
  {
    id: "foundation",
    glyph: "F",
    name: "FOUNDATION",
    caption: "(Construimos las bases para crecer.)",
    glowPosition: "22% 18%",
  },
  {
    id: "digital-reset",
    glyph: "D",
    name: "DIGITAL RESET",
    caption: "(Repensamos tu experiencia digital.)",
    glowPosition: "78% 76%",
  },
  {
    id: "global-launch",
    glyph: "G",
    name: "GLOBAL LAUNCH",
    caption: "(Hacemos que tu lanzamiento se note.)",
    glowPosition: "65% 24%",
  },
  {
    id: "investor-readiness",
    glyph: "I",
    name: "INVESTOR READINESS",
    caption: "(Mostramos el valor de tu negocio.)",
    glowPosition: "35% 74%",
  },
];
