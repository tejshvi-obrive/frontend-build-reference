"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "@/components/ui/Container";
import { statisticsData } from "@/data/statistics";

gsap.registerPlugin(ScrollTrigger);

export function Statistics() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const counters = root.querySelectorAll<HTMLElement>("[data-target]");

    const ctx = gsap.context(() => {
      counters.forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const prefix = el.dataset.prefix || "";
        const suffix = el.dataset.suffix || "";
        const formatLocale = el.dataset.locale === "true";

        const state = { val: 0 };
        gsap.to(state, {
          val: target,
          duration: 1.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            const rounded = Math.round(state.val);
            const formatted = formatLocale
              ? rounded.toLocaleString("es-AR")
              : String(rounded);
            el.textContent = `${prefix}${formatted}${suffix}`;
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="estadisticas"
      ref={sectionRef}
      aria-label="Métricas de impacto"
      className="py-16 md:py-24"
    >
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-10 lg:gap-12">
          <p className="text-[11px] leading-[1.45] text-[#9E9E9E] max-w-[205px] shrink-0">
            <span className="text-[#00FFC2]">/</span> Qué cambia cuando ponemos
            las ideas en acción.
          </p>

          <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-8 flex-1">
            {statisticsData.map((stat) => (
              <div key={stat.id} className="flex flex-col">
                <dt className="order-2 mt-2 text-[9.5px] uppercase tracking-[0.04em] text-[#8E8E8E]">
                  {stat.label}
                </dt>
                <dd
                  className="order-1 text-[clamp(1.75rem,2.35vw,2.35rem)] font-medium tracking-[-0.03em] leading-none text-white tabular-nums"
                  {...(stat.numericTarget !== undefined
                    ? {
                        "data-target": stat.numericTarget,
                        "data-prefix": stat.prefix || "",
                        "data-suffix": stat.suffix || "",
                        "data-locale": stat.formatLocale ? "true" : "false",
                      }
                    : {})}
                >
                  {stat.numericTarget !== undefined && stat.formatLocale
                    ? `${stat.prefix || ""}${stat.numericTarget.toLocaleString("es-AR")}${stat.suffix || ""}`
                    : stat.valueText}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
