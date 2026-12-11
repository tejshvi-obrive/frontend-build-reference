import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "/nk — Creamos marcas, experiencias digitales y contenidos",
  description:
    "Unimos negocio, creatividad y tecnología para crear marcas, productos digitales y experiencias que te ayudan a avanzar.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${dmSans.variable} bg-black text-white`}>
      <body className="min-h-screen bg-black text-white antialiased selection:bg-[#00f5c4]/25 selection:text-white">
        {children}
      </body>
    </html>
  );
}
