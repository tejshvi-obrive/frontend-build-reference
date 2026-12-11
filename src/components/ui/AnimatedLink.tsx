import { ArrowRight } from "lucide-react";

interface AnimatedLinkProps {
  href: string;
  children: string;
  className?: string;
  showArrow?: boolean;
}

/**
 * Small uppercase editorial CTA link with thin turquoise underline and smooth arrow glide.
 */
export function AnimatedLink({
  href,
  children,
  className = "",
  showArrow = true,
}: AnimatedLinkProps) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-2 text-[11px] md:text-[11.5px] font-medium uppercase tracking-[0.06em] text-white transition-colors duration-300 hover:text-[#00FFC2] ${className}`}
    >
      <span className="relative pb-[3px] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:bg-[#00FFC2] after:transition-transform after:duration-300 after:ease-out group-hover:after:scale-x-105">
        {children}
      </span>
      {showArrow ? (
        <ArrowRight
          aria-hidden="true"
          className="h-3.5 w-3.5 text-white transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:text-[#00FFC2]"
          strokeWidth={1.75}
        />
      ) : null}
    </a>
  );
}
