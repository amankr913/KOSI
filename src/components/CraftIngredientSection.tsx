"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

export function CraftIngredientSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const { gsap, ScrollTrigger } = ensureGsap();

    const ctx = gsap.context(() => {
      gsap.from("[data-craft-reveal]", {
        y: 20,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="craft"
      ref={sectionRef}
      className="relative overflow-hidden section-parchment-alt border-b border-[#6E1414]/15 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          {/* Left Full-Height Mithila Deer */}
          <div
            data-craft-reveal
            aria-hidden="true"
            className="hidden lg:flex lg:col-span-2 justify-start self-end"
          >
            <div className="relative w-full max-w-[190px] aspect-[1728/2304]">
              <Image
                src="/images/mithila2/deer.png"
                alt=""
                fill
                sizes="190px"
                className="object-contain object-bottom"
              />
            </div>
          </div>

          {/* Center Editorial Photograph + Copy */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center rounded-2xl border border-[#6E1414]/15 bg-[#FAF5EC] p-6 sm:p-8 shadow-[0_14px_34px_-18px_rgba(30,27,24,0.18)]">
            <div
              data-craft-reveal
              className="md:col-span-6 relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#D8B45A]/50 bg-[#EDE5D6]"
            >
              <Image
                src="/images/about-makhana.jpg"
                alt="Slow-roasted makhana served in a carved wooden bowl"
                fill
                sizes="(max-width: 768px) 90vw, 380px"
                className="object-cover"
              />
            </div>

            <div data-craft-reveal className="md:col-span-6">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#6E1414] mb-2">
                The Ingredient
              </p>
              <h2 className="font-serif text-[1.9rem] sm:text-[2.25rem] font-bold tracking-[-0.02em] leading-[1.12] text-[#1E1B18]">
                What is Makhana?
              </h2>
              <p className="mt-4 text-[0.94rem] leading-[1.7] text-[#5A5147]">
                Popped from the seeds of the <em className="italic text-[#1E1B18]">Euryale ferox</em>{" "}
                lotus plant, makhana has been prized in Mithila for generations. We slow-roast
                every batch in olive oil rather than deep-frying—preserving its light, crisp bite
                and natural protein.
              </p>
              <div className="mt-5 pt-4 border-t border-[#1E1B18]/10 flex flex-wrap gap-x-6 gap-y-2 text-[0.8rem] font-semibold text-[#6E1414]">
                <span>0g Trans Fat</span>
                <span>0mg Cholesterol</span>
                <span>~14.8g Fibre / 100g</span>
              </div>
            </div>
          </div>

          {/* Right Full-Height Mithila Peacock */}
          <div
            data-craft-reveal
            aria-hidden="true"
            className="hidden lg:flex lg:col-span-2 justify-end self-end"
          >
            <div className="relative w-full max-w-[190px] aspect-[1728/2304]">
              <Image
                src="/images/mithila2/peacock.png"
                alt=""
                fill
                sizes="190px"
                className="object-contain object-bottom -scale-x-100"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
