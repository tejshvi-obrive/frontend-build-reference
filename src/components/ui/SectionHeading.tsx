import { Reveal } from "@/components/animations/Reveal";

interface SectionHeadingProps {
  as?: "h1" | "h2";
  primary: string;
  firstLineSecondary?: string;
  secondaryLines: string[];
  description: string;
  descriptionMaxWidth?: string;
  id?: string;
}

/**
 * Editorial centered section heading with white primary word, turquoise period, and muted grey continuation.
 */
export function SectionHeading({
  as = "h2",
  primary,
  firstLineSecondary,
  secondaryLines,
  description,
  descriptionMaxWidth = "max-w-[490px]",
  id,
}: SectionHeadingProps) {
  const Tag = as;

  return (
    <header className="text-center flex flex-col items-center">
      <Reveal>
        <Tag
          id={id}
          className="text-[clamp(2.5rem,4.9vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.035em] text-white"
        >
          <span>
            {primary}
            <span className="text-[#00FFC2]">.</span>
            {firstLineSecondary ? (
              <span className="text-[#454545]"> {firstLineSecondary}</span>
            ) : null}
          </span>
          {secondaryLines.map((line, index) => (
            <span key={index} className="block text-[#454545]">
              {line}
            </span>
          ))}
        </Tag>
      </Reveal>
      <Reveal delay={0.12}>
        <p
          className={`mt-6 md:mt-7 text-[13px] md:text-[13.5px] leading-[1.45] text-[#D4D4D4] ${descriptionMaxWidth}`}
        >
          {description}
        </p>
      </Reveal>
    </header>
  );
}
