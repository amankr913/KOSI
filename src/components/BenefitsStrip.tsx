import React, { useEffect, useRef } from "react";
import { Flame, Leaf, Sparkles, WheatOff } from "lucide-react";
import { PRODUCT_BENEFITS } from "@/data/products";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";
import { getWebpSrc, getWebpSrcSet } from "@/lib/utils";

const BENEFIT_ICONS: Record<string, React.ReactNode> = {
  "high-protein": <Leaf className="w-4 h-4" strokeWidth={1.75} />,
  "gluten-free": <WheatOff className="w-4 h-4" strokeWidth={1.75} />,
  "light-crunchy": <Sparkles className="w-4 h-4" strokeWidth={1.75} />,
  "roasted-not-fried": <Flame className="w-4 h-4" strokeWidth={1.75} />,
};

export function BenefitsStrip() {
  const stripRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !stripRef.current) return;
    const { gsap, ScrollTrigger } = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-benefit-item]", {
        y: 14,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        immediateRender: false,
        clearProps: "transform",
        scrollTrigger: {
          trigger: stripRef.current,
          start: "top 92%",
          once: true,
        },
      });
      ScrollTrigger.refresh();
    }, stripRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={stripRef}
      aria-label="Product benefits"
      className="relative overflow-hidden section-parchment-alt border-y border-[#6E1414]/20 py-6 sm:py-8"
    >
      <div className="mx-auto max-w-[1260px] px-4 sm:px-8 lg:px-10 flex items-center justify-between gap-4">
        <img
          src={getWebpSrc("/images/mithila2/lotus.png")}
          srcSet={getWebpSrcSet("/images/mithila2/lotus.png")}
          sizes="48px"
          width={1200}
          height={1200}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="hidden md:block w-12 h-12 shrink-0 object-contain opacity-85"
        />

        <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-0 lg:divide-x divide-[#6E1414]/20">
          {PRODUCT_BENEFITS.map((benefit) => (
            <div
              key={benefit.id}
              data-benefit-item
              className="flex items-center justify-start sm:justify-center gap-2.5 sm:gap-3 px-1 sm:px-3 py-1.5 lg:py-0"
            >
              <span className="inline-flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-[#6E1414]/50 bg-[#FAF5EC] text-[#6E1414]">
                {BENEFIT_ICONS[benefit.id]}
              </span>
              <span className="text-[0.82rem] sm:text-[0.9rem] font-semibold text-[#1E1B18] leading-tight sm:whitespace-nowrap">
                {benefit.label}
              </span>
            </div>
          ))}
        </div>

        <img
          src={getWebpSrc("/images/mithila2/lotus.png")}
          srcSet={getWebpSrcSet("/images/mithila2/lotus.png")}
          sizes="48px"
          width={1200}
          height={1200}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="hidden md:block w-12 h-12 shrink-0 object-contain opacity-85 -scale-x-100"
        />
      </div>
    </section>
  );
}
