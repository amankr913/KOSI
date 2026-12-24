"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { Flame, Leaf, Sparkles, WheatOff } from "lucide-react";
import { PRODUCT_BENEFITS } from "@/data/products";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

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
        stagger: 0.07,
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
      className="relative overflow-hidden section-parchment-alt border-y border-[#6E1414]/20 py-7 sm:py-8"
    >
      <div className="mx-auto max-w-[1260px] px-6 sm:px-10 flex items-center justify-between gap-4">
        {/* Left Compact Lotus Emblem */}
        <div
          aria-hidden="true"
          className="hidden md:block relative w-12 h-12 shrink-0 opacity-85"
        >
          <Image
            src="/images/mithila2/lotus.png"
            alt=""
            fill
            sizes="48px"
            className="object-contain"
          />
        </div>

        <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-y-4 md:gap-y-0 md:divide-x md:divide-[#6E1414]/20">
          {PRODUCT_BENEFITS.map((benefit) => (
            <div
              key={benefit.id}
              data-benefit-item
              className="flex items-center justify-start md:justify-center gap-3 px-2 sm:px-4"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#6E1414]/50 bg-[#FAF5EC] text-[#6E1414]">
                {BENEFIT_ICONS[benefit.id]}
              </span>
              <span className="text-[0.86rem] sm:text-[0.9rem] font-semibold text-[#1E1B18]">
                {benefit.label}
              </span>
            </div>
          ))}
        </div>

        {/* Right Compact Lotus Emblem */}
        <div
          aria-hidden="true"
          className="hidden md:block relative w-12 h-12 shrink-0 opacity-85"
        >
          <Image
            src="/images/mithila2/lotus.png"
            alt=""
            fill
            sizes="48px"
            className="object-contain -scale-x-100"
          />
        </div>
      </div>
    </section>
  );
}
