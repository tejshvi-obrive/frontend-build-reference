import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Shared editorial container matching ~68% desktop width (1300px at 1920px, ~976px at 1440px).
 */
export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-[calc(100%-40px)] sm:w-[88vw] lg:w-[min(78vw,1300px)] xl:w-[min(67.71vw,1300px)] max-w-[1300px] ${className}`}
    >
      {children}
    </div>
  );
}
