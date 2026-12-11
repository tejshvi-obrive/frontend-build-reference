"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { footerNavColumns } from "@/data/footer";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [touched, setTouched] = useState(false);

  const validateEmail = (val: string): string => {
    const trimmed = val.trim();
    if (!trimmed) {
      return "Ingresá un correo electrónico para suscribirte.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(trimmed)) {
      return "Ingresá un correo válido con formato nombre@dominio.com.";
    }
    return "";
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched(true);
    const err = validateEmail(email);
    if (err) {
      setStatus("error");
      setErrorMessage(err);
      return;
    }
    setStatus("success");
    setErrorMessage("");
    setEmail("");
    setTouched(false);
  };

  const handleBlur = () => {
    if (!email && !touched) return;
    setTouched(true);
    const err = validateEmail(email);
    if (err) {
      setStatus("error");
      setErrorMessage(err);
    } else {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  const handleChange = (val: string) => {
    setEmail(val);
    if (status === "success") {
      setStatus("idle");
    }
    if (touched) {
      const err = validateEmail(val);
      if (err) {
        setStatus("error");
        setErrorMessage(err);
      } else {
        setStatus("idle");
        setErrorMessage("");
      }
    }
  };

  return (
    <footer
      id="contacto"
      className="bg-black text-white pt-24 md:pt-36 pb-12 md:pb-16"
    >
      <Container>
        {/* TOP ROW: Oversized /nk® logo + Impact Statement + Contact Links */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left: /nk® mark */}
          <div className="lg:col-span-4">
            <a
              href="#servicios"
              aria-label="nk studio, volver al inicio"
              className="inline-flex items-start leading-none tracking-[-0.05em] select-none"
            >
              <span className="text-[clamp(4.25rem,6.8vw,7.75rem)] font-semibold leading-[0.86]">
                <span className="text-[#00FFC2]">/</span>
                <span className="text-white">nk</span>
              </span>
              <sup className="ml-1.5 mt-1 text-[20px] md:text-[26px] font-normal text-white/90 leading-none">
                ®
              </sup>
            </a>
          </div>

          {/* Center: Statement + Paragraph */}
          <div className="lg:col-span-5">
            <p className="text-[clamp(1.55rem,2.35vw,2.65rem)] font-medium leading-[1.08] tracking-[-0.03em]">
              <span className="text-white">Creamos impacto</span>
              <span className="text-[#00FFC2]">.</span>{" "}
              <span className="text-[#434343]">
                Junto a organizaciones ambiciosas en momentos de crecimiento y
                cambio.
              </span>
            </p>
            <p className="mt-7 max-w-[440px] text-[12.5px] leading-[1.5] text-[#585858]">
              Unimos negocio, creatividad y tecnología para crear marcas,
              productos digitales y experiencias que te ayudan a avanzar. Con
              más de 20 años de trabajo y proyectos en más de 17 países,
              seguimos buscando lo mismo: hacer un trabajo que importe.
            </p>
          </div>

          {/* Right: Two uppercase underlined CTA links */}
          <div className="lg:col-span-3 flex flex-wrap items-start lg:justify-end gap-6">
            <AnimatedLink href="mailto:hola@nk.studio" showArrow={false}>
              HOLA@NK.STUDIO
            </AnimatedLink>
            <AnimatedLink href="#newsletter-email" showArrow={false}>
              HABLEMOS
            </AnimatedLink>
          </div>
        </div>

        {/* MIDDLE ROW: Newsletter + 5 Navigation Columns */}
        <div className="mt-20 md:mt-28 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-start">
          {/* Left: /nk.news newsletter */}
          <div className="lg:col-span-4 max-w-[270px]">
            <p className="text-[26px] md:text-[31px] leading-none tracking-[-0.03em]">
              <span className="text-[#00FFC2] font-semibold">/</span>
              <span className="text-white font-semibold">nk</span>
              <span className="text-white font-normal">.news</span>
            </p>
            <p className="mt-5 text-[11.5px] leading-[1.48] text-[#B8B8B8]">
              Cada dos semanas compartimos ideas, proyectos y aprendizajes sobre
              creatividad y negocios. Unas 1.000 palabras para conocer el
              trabajo detrás del trabajo.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-8"
              aria-label="Suscripción a nk.news"
            >
              <label htmlFor="newsletter-email" className="visually-hidden">
                Ingresá tu email para suscribirte a nk.news
              </label>
              <div className="relative flex items-center border-b border-[#00FFC2] pb-2 focus-within:border-white transition-colors">
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => handleChange(e.target.value)}
                  onBlur={handleBlur}
                  placeholder="INGRESÁ TU EMAIL"
                  aria-invalid={status === "error" ? "true" : "false"}
                  aria-describedby={
                    status === "error"
                      ? "newsletter-error"
                      : status === "success"
                        ? "newsletter-success"
                        : "newsletter-privacy"
                  }
                  className={`newsletter-input w-full bg-transparent pr-8 text-[11px] uppercase tracking-[0.06em] text-white placeholder:text-white/90 focus:outline-none ${
                    status === "error" ? "user-invalid-fallback" : ""
                  }`}
                />
                <button
                  type="submit"
                  aria-label="Enviar email de suscripción"
                  className="absolute right-0 inline-flex h-7 w-7 items-center justify-end text-white transition-transform duration-300 hover:translate-x-1 hover:text-[#00FFC2]"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>

              {status === "error" ? (
                <p
                  id="newsletter-error"
                  role="alert"
                  className="mt-2.5 text-[10.5px] leading-[1.35] text-[#ff7676]"
                >
                  {errorMessage}
                </p>
              ) : null}

              {status === "success" ? (
                <p
                  id="newsletter-success"
                  aria-live="polite"
                  className="mt-2.5 text-[10.5px] leading-[1.35] text-[#00FFC2]"
                >
                  Suscripción de demostración confirmada. No se almacenó ningún
                  dato.
                </p>
              ) : null}

              <p
                id="newsletter-privacy"
                className="mt-3 text-[10px] leading-[1.42] text-[#585858]"
              >
                Solo te vamos a escribir sobre /nk.news.
                <br />
                Leé nuestra Política de Privacidad. Podés darte de baja cuando
                quieras.
              </p>
            </form>
          </div>

          {/* Right: 5 Navigation Columns */}
          <nav
            aria-label="Navegación del pie de página"
            className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-6 gap-y-10"
          >
            {footerNavColumns.map((col) => (
              <div key={col.heading}>
                <h3 className="text-[12px] font-medium text-white mb-5">
                  {col.heading}
                </h3>
                <ul role="list" className="flex flex-col gap-3">
                  {col.links.map((item) => (
                    <li key={`${col.heading}-${item.label}`}>
                      <a
                        href={item.href}
                        className="group inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.05em] text-[#8E8E8E] transition-colors duration-200 hover:text-white"
                      >
                        {item.highlightSlash ? (
                          <span className="text-[#00FFC2] font-semibold">/</span>
                        ) : (
                          <span
                            aria-hidden="true"
                            className="hidden sm:inline-block w-0 overflow-hidden text-[#00FFC2] transition-all duration-200 group-hover:w-2.5"
                          >
                            /
                          </span>
                        )}
                        <span
                          className={
                            item.highlightSlash ? "text-white font-medium" : ""
                          }
                        >
                          {item.label}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* BOTTOM ROW: Memberships, Socials, Language, Copyright */}
        <div className="mt-20 md:mt-24 pt-6 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="text-[11px] leading-[1.5]">
              <span className="font-medium text-white">Miembros de</span>{" "}
              <span className="text-[#8E8E8E]">
                SoDA, EO, IADAS, Interact, Awwwards, FWA y AIVA.
              </span>
            </p>

            <div className="flex flex-wrap items-center justify-between md:justify-end gap-8">
              {/* Monochrome social icons */}
              <ul
                role="list"
                aria-label="Redes sociales"
                className="flex items-center gap-5 text-[#8E8E8E]"
              >
                <li>
                  <a
                    href="#contacto"
                    aria-label="Awwwards"
                    className="text-[12px] font-bold tracking-tight transition-colors hover:text-white"
                  >
                    W.
                  </a>
                </li>
                <li>
                  <a
                    href="#contacto"
                    aria-label="Instagram"
                    className="inline-flex items-center transition-colors hover:text-white"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-3.5 w-3.5 fill-none stroke-current"
                      strokeWidth="1.8"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="#contacto"
                    aria-label="LinkedIn"
                    className="text-[12px] font-bold transition-colors hover:text-white"
                  >
                    in
                  </a>
                </li>
                <li>
                  <a
                    href="#contacto"
                    aria-label="X"
                    className="text-[12px] font-medium transition-colors hover:text-white"
                  >
                    𝕏
                  </a>
                </li>
                <li>
                  <a
                    href="#contacto"
                    aria-label="Behance"
                    className="text-[12px] font-semibold transition-colors hover:text-white"
                  >
                    Bē
                  </a>
                </li>
                <li>
                  <a
                    href="#contacto"
                    aria-label="Facebook"
                    className="text-[12px] font-bold transition-colors hover:text-white"
                  >
                    f
                  </a>
                </li>
                <li>
                  <a
                    href="#contacto"
                    aria-label="YouTube"
                    className="inline-flex items-center transition-colors hover:text-white"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-3.5 w-3.5 fill-current"
                    >
                      <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28.2 28.2 0 0 0 2 12a28.2 28.2 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3-5.2 3Z" />
                    </svg>
                  </a>
                </li>
              </ul>

              {/* Language indicator ESP ↓ */}
              <a
                href="#servicios"
                aria-label="Idioma Español, volver arriba"
                className="inline-flex items-center gap-1.5 border-b border-[#00FFC2] pb-0.5 text-[10.5px] font-medium uppercase tracking-[0.06em] text-white transition-colors hover:text-[#00FFC2]"
              >
                <span>ESP</span>
                <span aria-hidden="true" className="text-[11px]">
                  ↓
                </span>
              </a>
            </div>
          </div>

          <p className="text-[10px] text-[#585858]">
            © 2006–2026 Todos los derechos reservados. Privacidad. Legal. Calidad.
          </p>
        </div>
      </Container>
    </footer>
  );
}
