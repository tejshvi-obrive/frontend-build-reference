import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/animations/Reveal";

export function Clients() {
  return (
    <section
      id="clientes"
      aria-label="Clientes"
      className="py-16 md:py-24"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 lg:gap-12">
            <p className="text-[11px] leading-[1.45] text-[#9E9E9E] max-w-[205px] shrink-0">
              <span className="text-[#00FFC2]">/</span> Con quiénes trabajamos
              para llegar mucho más lejos.
            </p>

            <ul
              role="list"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-6 items-center justify-items-start lg:justify-items-center flex-1 text-[#DEDEDE]"
            >
              {/* unicef */}
              <li className="opacity-85 hover:opacity-100 transition-opacity duration-300">
                <svg
                  role="img"
                  aria-label="UNICEF"
                  viewBox="0 0 112 28"
                  className="h-5 w-auto fill-current"
                >
                  <text
                    x="0"
                    y="20"
                    fontFamily="sans-serif"
                    fontSize="18"
                    fontWeight="600"
                    letterSpacing="-0.5"
                  >
                    unicef
                  </text>
                  <circle cx="72" cy="14" r="8" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  <ellipse cx="72" cy="14" rx="4" ry="8" fill="none" stroke="currentColor" strokeWidth="1.1" />
                  <line x1="64" y1="14" x2="80" y2="14" stroke="currentColor" strokeWidth="1.1" />
                </svg>
              </li>

              {/* VTEX */}
              <li className="opacity-85 hover:opacity-100 transition-opacity duration-300">
                <svg
                  role="img"
                  aria-label="VTEX"
                  viewBox="0 0 100 28"
                  className="h-5 w-auto fill-current"
                >
                  <path d="M4 6 L12 22 L20 6 L16 6 L12 15 L8 6 Z" />
                  <text
                    x="26"
                    y="20"
                    fontFamily="sans-serif"
                    fontSize="16"
                    fontWeight="700"
                    letterSpacing="1.5"
                  >
                    VTEX
                  </text>
                </svg>
              </li>

              {/* NYU | STERN */}
              <li className="opacity-85 hover:opacity-100 transition-opacity duration-300">
                <svg
                  role="img"
                  aria-label="NYU Stern"
                  viewBox="0 0 124 28"
                  className="h-4.5 w-auto fill-current"
                >
                  <rect x="0" y="6" width="14" height="16" rx="1.5" />
                  <path d="M7 9 L7 19 M4 13 L7 9 L10 13" stroke="#000" strokeWidth="1.5" fill="none" />
                  <text
                    x="20"
                    y="19"
                    fontFamily="sans-serif"
                    fontSize="12"
                    fontWeight="600"
                    letterSpacing="1"
                  >
                    NYU | STERN
                  </text>
                </svg>
              </li>

              {/* Globant */}
              <li className="opacity-85 hover:opacity-100 transition-opacity duration-300">
                <svg
                  role="img"
                  aria-label="Globant"
                  viewBox="0 0 118 28"
                  className="h-5 w-auto fill-current"
                >
                  <text
                    x="0"
                    y="20"
                    fontFamily="sans-serif"
                    fontSize="17"
                    fontWeight="600"
                    letterSpacing="-0.4"
                  >
                    Globant
                  </text>
                  <path d="M74 9 L82 14.5 L74 20 L74 17 L78 14.5 L74 12 Z" />
                </svg>
              </li>

              {/* IKEA */}
              <li className="opacity-85 hover:opacity-100 transition-opacity duration-300">
                <svg
                  role="img"
                  aria-label="IKEA"
                  viewBox="0 0 92 30"
                  className="h-6 w-auto fill-current"
                >
                  <rect x="2" y="3" width="76" height="24" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  <ellipse cx="40" cy="15" rx="33" ry="9" fill="none" stroke="currentColor" strokeWidth="1.2" />
                  <text
                    x="40"
                    y="19.5"
                    textAnchor="middle"
                    fontFamily="sans-serif"
                    fontSize="13"
                    fontWeight="800"
                    letterSpacing="1.2"
                  >
                    IKEA
                  </text>
                </svg>
              </li>

              {/* pomelo */}
              <li className="opacity-85 hover:opacity-100 transition-opacity duration-300">
                <svg
                  role="img"
                  aria-label="pomelo"
                  viewBox="0 0 112 28"
                  className="h-5 w-auto fill-current"
                >
                  <polygon points="8,5 17,9.5 17,19 8,23.5 1,19 1,9.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="9" cy="14" r="2.5" />
                  <text
                    x="24"
                    y="19"
                    fontFamily="sans-serif"
                    fontSize="15"
                    fontWeight="600"
                    letterSpacing="-0.3"
                  >
                    pomelo
                  </text>
                </svg>
              </li>
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
