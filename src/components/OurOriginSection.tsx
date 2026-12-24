"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

export function OurOriginSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const { gsap, ScrollTrigger } = ensureGsap();

    const ctx = gsap.context(() => {
      gsap.from("[data-origin-text]", {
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

      gsap.fromTo(
        "[data-origin-arch]",
        { y: 24 },
        {
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-origin-arch]",
            start: "top 85%",
            once: true,
          },
        }
      );

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="our-origin"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#6E1414] text-[#F4ECE0] pt-14 pb-0 sm:pt-18"
    >
      <div aria-hidden="true" className="h-px w-full bg-[#D8B45A]/30" />

      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 pt-8 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          {/* Left Origin Copy */}
          <div className="lg:col-span-5 pb-14 lg:pb-16">
            <div
              data-origin-text
              className="flex items-center gap-3 text-[0.74rem] font-semibold uppercase tracking-[0.24em] text-[#D8B45A] mb-4"
            >
              <span>Our Origin</span>
              <span className="h-px w-16 bg-[#D8B45A]/45" />
            </div>

            <h2
              data-origin-text
              className="font-serif text-[2.3rem] sm:text-[3rem] font-bold tracking-[-0.02em] leading-[1.08] text-[#F4ECE0]"
            >
              The Goodness
              <br />
              of Bihar
            </h2>

            <p
              data-origin-text
              className="mt-5 text-[0.98rem] sm:text-[1.04rem] leading-[1.7] text-[#F4ECE0]/85 max-w-md"
            >
              Sourced from the fertile wetlands of Bihar, our{" "}
              <em className="italic">Euryale ferox</em> makhana carries a legacy of purity,
              traditional harvesting, and natural nutrition.
            </p>

            {/* Concise Origin Highlights */}
            <div
              data-origin-text
              className="mt-7 pt-6 border-t border-[#F4ECE0]/16 grid grid-cols-2 gap-6 max-w-md"
            >
              <div>
                <p className="text-[0.7rem] uppercase tracking-[0.2em] text-[#D8B45A]">
                  Harvest Region
                </p>
                <p className="mt-1 text-[0.92rem] font-medium text-[#F4ECE0]">
                  Mithila Wetlands, Bihar
                </p>
              </div>
              <div>
                <p className="text-[0.7rem] uppercase tracking-[0.2em] text-[#D8B45A]">
                  Craft Method
                </p>
                <p className="mt-1 text-[0.92rem] font-medium text-[#F4ECE0]">
                  Small-Batch Slow Roast
                </p>
              </div>
            </div>

            <div data-origin-text className="mt-8">
              <Link
                href="/our-story"
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#F4ECE0]/55 px-6 py-2.5 text-[0.88rem] font-medium text-[#F4ECE0] transition-colors hover:bg-[#F4ECE0] hover:text-[#6E1414]"
              >
                <span>Our Story</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </Link>
            </div>
          </div>

          {/* Right Semicircular Mithila Village & Heritage Arch (Balanced, No Dead Sky) */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <div
              data-origin-arch
              className="relative w-full max-w-[650px] rounded-t-[999px] border-t-[6px] border-x-[6px] border-[#D8B45A]/85 bg-[radial-gradient(circle_at_50%_38%,#FFFDF8_0%,#F4ECE0_68%,#E8D8BF_100%)] px-6 pt-10 pb-0 sm:px-10 sm:pt-12 shadow-[0_-12px_40px_rgba(0,0,0,0.22)] overflow-hidden"
            >
              {/* Inner Decorative Arch Rule */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 top-3 bottom-0 rounded-t-[999px] border-t border-x border-[#6E1414]/45"
              />

              {/* Upper Arch Crest: Lotus + Flying Bird */}
              <div className="relative flex items-center justify-center gap-8 sm:gap-14 pt-2">
                <div className="relative w-11 h-11 opacity-80">
                  <Image
                    src="/images/mithila2/bird.png"
                    alt=""
                    fill
                    sizes="44px"
                    className="object-contain"
                  />
                </div>
                <div className="relative w-16 h-16 sm:w-20 sm:h-20">
                  <Image
                    src="/images/mithila2/lotus.png"
                    alt=""
                    fill
                    sizes="80px"
                    className="object-contain"
                  />
                </div>
                <div className="relative w-11 h-11 opacity-80 -scale-x-100">
                  <Image
                    src="/images/mithila2/bird.png"
                    alt=""
                    fill
                    sizes="44px"
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Layered Village + Woman Composition Filling Arch Width */}
              <div className="relative w-full -mt-2">
                <div className="relative w-full aspect-[16/8.2] scale-[1.06] origin-bottom">
                  <Image
                    src="/images/mithila2/bihar-village.png"
                    alt="Traditional Mithila village landscape in Bihar"
                    fill
                    sizes="(max-width: 1024px) 92vw, 600px"
                    className="object-contain object-bottom"
                  />
                </div>

                {/* Woman carrying earthen pot anchored foreground-left */}
                <div className="pointer-events-none absolute bottom-1 left-2 sm:left-6 w-20 sm:w-28 aspect-[1728/2304]">
                  <Image
                    src="/images/mithila2/woman-pot.png"
                    alt="Mithila woman carrying earthen pot and lotus"
                    fill
                    sizes="112px"
                    className="object-contain object-bottom drop-shadow-[0_6px_10px_rgba(30,27,24,0.18)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
