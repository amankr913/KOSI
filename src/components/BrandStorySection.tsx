"use client";

import React, { useEffect, useRef } from "react";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

export function BrandStorySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const { gsap } = ensureGsap();

    const ctx = gsap.context(() => {
      gsap.from("[data-story-reveal]", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="our-story"
      ref={sectionRef}
      className="bg-[#EDE5D6] py-20 sm:py-28 lg:py-32 border-t border-[#20231F]/12"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p
              data-story-reveal
              className="text-[0.74rem] font-semibold uppercase tracking-[0.24em] text-[#073B27] mb-4"
            >
              Our Story
            </p>
            <h2
              data-story-reveal
              className="text-[2.1rem] sm:text-[2.65rem] font-bold tracking-[-0.03em] leading-[1.1] text-[#20231F]"
            >
              An Everyday Indian Classic, Refined.
            </h2>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 text-[0.98rem] leading-[1.75] text-[#20231F]/80">
            <p data-story-reveal>
              KOSHI began with a simple observation: Indian households have trusted roasted makhana
              for generations, yet store shelves offered little between greasy fried snacks and
              uninspiring health food.
            </p>
            <p data-story-reveal>
              We source uniform popped lotus seeds, slow-roast each batch in olive oil rather than
              deep-frying, and season with restraint—from pure unflavoured kernels to classic pink
              salt, fiery peri peri, and tangy cheese.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
