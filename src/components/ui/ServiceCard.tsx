"use client";

import Image from "next/image";
import { useState } from "react";
import type { ServiceItem } from "@/data/services";

interface ServiceCardProps {
  service: ServiceItem;
  priority?: boolean;
}

/**
 * Service showcase card with CSS blur-to-focus hover interaction and touch tap toggle.
 */
export function ServiceCard({ service, priority = false }: ServiceCardProps) {
  const [active, setActive] = useState(false);

  return (
    <article
      className="service-card group flex flex-col"
      data-active={active ? "true" : "false"}
      onClick={() => setActive((prev) => !prev)}
    >
      <div className="relative aspect-[1.23/1] w-full overflow-hidden rounded-[2px] bg-[#0a0a0a]">
        <Image
          src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${service.image}`}
          alt={service.alt}
          fill
          sizes="(max-width: 768px) 92vw, (max-width: 1440px) 44vw, 638px"
          priority={priority}
          className="service-media-img object-cover"
        />
      </div>

      <div className="mt-4 md:mt-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5 sm:gap-6">
        <h3 className="text-[28px] lg:text-[33px] font-medium tracking-[-0.03em] leading-none text-white shrink-0">
          <span className="text-[#00FFC2]">/</span>
          {service.title}
        </h3>
        <p className="text-[11px] lg:text-[11.5px] leading-[1.45] text-[#B8B8B8] sm:max-w-[54%]">
          {service.description}
        </p>
      </div>
    </article>
  );
}
