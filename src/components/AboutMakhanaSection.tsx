"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

export function AboutMakhanaSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const { gsap } = ensureGsap();

    const ctx = gsap.context(() => {
      gsap.from("[data-about-text]", {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      gsap.fromTo(
        "[data-about-clip]",
        { clipPath: "inset(14% 0% 14% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.15,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: "[data-about-clip]",
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.from("[data-about-img]", {
        scale: 1.09,
        duration: 1.25,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-about-clip]",
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about-makhana"
      ref={sectionRef}
      className="bg-[#F6F1E7] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Photograph with Clipping Reveal */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div
              data-about-clip
              className="relative aspect-[4/3] w-full overflow-hidden bg-[#EDE5D6]"
            >
              <Image
                data-about-img
                src="/images/about-makhana.jpg"
                alt="Slow-roasted makhana served in a natural dark wood bowl on travertine stone"
                fill
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Asymmetric Editorial Copy */}
          <div className="lg:col-span-5 order-1 lg:order-2 lg:pl-4">
            <p
              data-about-text
              className="text-[0.75rem] font-semibold uppercase tracking-[0.24em] text-[#073B27] mb-4"
            >
              The Ingredient
            </p>

            <h2
              data-about-text
              className="text-[2.1rem] sm:text-[2.65rem] font-bold tracking-[-0.025em] leading-[1.12] text-[#20231F]"
            >
              What is Makhana?
            </h2>

            <div data-about-text className="mt-6 space-y-5 text-[1.02rem] leading-[1.75] text-[#20231F]/78">
              <p>
                Makhana—also known as fox nuts or popped lotus seeds—is harvested from the{" "}
                <em className="italic text-[#20231F]">Euryale ferox</em> aquatic plant, cultivated for
                generations across India’s freshwater wetlands.
              </p>
              <p>
                Once dried and gently popped, each kernel transforms into a crisp, airy puff.
                Instead of deep-frying, KOSHI slow-roasts every batch to preserve its clean,
                lightweight crunch and natural protein—making everyday snacking feel effortless.
              </p>
            </div>

            <div
              data-about-text
              className="mt-10 pt-7 border-t border-[#20231F]/12 grid grid-cols-2 gap-6"
            >
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.2em] text-[#20231F]/55">
                  Botanical Origin
                </p>
                <p className="mt-1.5 text-[0.98rem] font-semibold text-[#073B27]">
                  Euryale ferox
                </p>
              </div>
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.2em] text-[#20231F]/55">
                  Preparation
                </p>
                <p className="mt-1.5 text-[0.98rem] font-semibold text-[#073B27]">
                  Slow-Roasted, Never Fried
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
