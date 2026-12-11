"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatedLink } from "@/components/ui/AnimatedLink";

gsap.registerPlugin(ScrollTrigger);

export function MethodBanner() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bg,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="metodo"
      ref={sectionRef}
      aria-labelledby="method-heading"
      className="relative w-full overflow-hidden bg-black min-h-[540px] sm:min-h-[640px] lg:aspect-[16/9] flex flex-col items-center justify-center"
    >
      {/* Background landscape with subtle parallax */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-[10%] inset-x-0"
      >
        <Image
          src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/banner-landscape.jpg`}
          alt="Paisaje oscuro de montañas con aurora verde esmeralda y monolito flotante"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-90"
        />
      </div>

      {/* Atmospheric emerald aurora & dark rocky vignette layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 52% 28%, rgba(0, 255, 194, 0.22) 0%, rgba(4, 48, 38, 0.32) 45%, transparent 78%), linear-gradient(180deg, rgba(0,0,0,0.68) 0%, rgba(2,18,14,0.28) 38%, rgba(3,22,17,0.45) 72%, rgba(0,0,0,0.92) 100%)",
        }}
      />

      {/* Luminous turquoise energy pool reflection on lower terrain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] left-[44%] h-[8%] w-[36%] -translate-x-1/4 rounded-full blur-2xl opacity-75"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0, 255, 194, 0.65) 0%, rgba(0, 175, 130, 0.25) 55%, transparent 100%)",
        }}
      />

      {/* Subtle star particles */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
      >
        <g fill="#B8FFF0">
          <circle cx="140" cy="110" r="1.4" opacity="0.7" />
          <circle cx="290" cy="180" r="1.8" opacity="0.5" />
          <circle cx="420" cy="95" r="1.2" opacity="0.8" />
          <circle cx="560" cy="210" r="1.5" opacity="0.6" />
          <circle cx="710" cy="130" r="1.1" opacity="0.7" />
          <circle cx="1050" cy="145" r="1.6" opacity="0.65" />
          <circle cx="1190" cy="90" r="1.3" opacity="0.8" />
          <circle cx="1340" cy="215" r="1.9" opacity="0.5" />
          <circle cx="1480" cy="120" r="1.4" opacity="0.75" />
          <circle cx="210" cy="340" r="1.2" opacity="0.45" />
          <circle cx="1410" cy="370" r="1.5" opacity="0.5" />
          <circle cx="880" cy="70" r="1.3" opacity="0.6" />
        </g>
      </svg>

      {/* Glowing diagonal outlined neon slash behind the main typography */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 900"
        className="banner-slash-glow pointer-events-none absolute inset-0 z-10 h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="neonSlashGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00FFC2" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#5CFFE0" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#00FFC2" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <polygon
          points="700,40 778,40 518,708 440,708"
          fill="rgba(0, 255, 194, 0.04)"
          stroke="url(#neonSlashGrad)"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <polygon
          points="707,50 769,50 511,698 449,698"
          fill="none"
          stroke="rgba(195, 255, 240, 0.45)"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>

      {/* Centered Display Headline */}
      <div className="relative z-20 px-5 text-center -translate-y-6 md:-translate-y-10">
        <h2
          id="method-heading"
          className="text-[clamp(3rem,7.2vw,8rem)] font-medium leading-[0.94] tracking-[-0.04em] text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.45)]"
        >
          <span className="block">Definimos</span>
          <span className="block">
            el rumbo<span className="text-[#00FFC2]">.</span>
          </span>
        </h2>
      </div>

      {/* Bottom Centered Supporting Description + CTA */}
      <div className="relative z-20 mt-6 md:mt-0 md:absolute md:bottom-0 left-0 right-0 px-5 pb-10 md:pb-12 lg:pb-14 pt-12 flex flex-col items-center text-center bg-gradient-to-t from-black/85 via-black/45 to-transparent">
        <p className="max-w-[540px] text-[12px] sm:text-[13px] leading-[1.48] text-[#D8E5E0]">
          Nos involucramos desde el principio y trabajamos cerca de tu equipo.
          Compartimos el proceso y alineamos negocio, creatividad y tecnología
          para que cada decisión responda a un objetivo común.
        </p>
        <AnimatedLink href="#contacto" className="mt-5">
          CONOCÉ NUESTRO MÉTODO
        </AnimatedLink>
      </div>
    </section>
  );
}
