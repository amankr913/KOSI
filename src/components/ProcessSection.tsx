"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { Flame, Leaf, Package, Sprout } from "lucide-react";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

const PROCESS_STEPS = [
  {
    id: "sourced",
    title: "Sourced from Bihar Farms",
    detail: "Hand-harvested lotus seeds from Mithila wetlands.",
    icon: <Sprout className="w-5 h-5" strokeWidth={1.75} />,
  },
  {
    id: "processed",
    title: "Traditionally Processed",
    detail: "Sun-dried and gently popped for an airy crunch.",
    icon: <Leaf className="w-5 h-5" strokeWidth={1.75} />,
  },
  {
    id: "roasted",
    title: "Carefully Roasted",
    detail: "Slow-roasted in olive oil, never deep fried.",
    icon: <Flame className="w-5 h-5" strokeWidth={1.75} />,
  },
  {
    id: "packed",
    title: "Packed with Care",
    detail: "Sealed fresh in 145 g recyclable jars.",
    icon: <Package className="w-5 h-5" strokeWidth={1.75} />,
  },
];

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const { gsap, ScrollTrigger } = ensureGsap();

    const ctx = gsap.context(() => {
      gsap.from("[data-process-line]", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.9,
        ease: "power3.inOut",
        immediateRender: false,
        scrollTrigger: {
          trigger: "[data-process-steps]",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from("[data-process-step]", {
        y: 18,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: "[data-process-steps]",
          start: "top 85%",
          once: true,
        },
      });

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden paper-grain py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
        {/* Framed Parchment Panel Holding Elephants + Timeline Together */}
        <div className="relative rounded-2xl border border-[#6E1414]/15 bg-[#FAF5EC] px-6 py-12 sm:px-10 sm:py-14 shadow-[0_14px_34px_-18px_rgba(30,27,24,0.16)]">
          {/* Centered Header */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#1E1B18]/75 mb-2">
              <span className="h-px w-10 bg-[#6E1414]/40" />
              <span>Our Process</span>
              <span className="h-px w-10 bg-[#6E1414]/40" />
            </div>
            <h2 className="font-serif text-[2.15rem] sm:text-[2.75rem] font-bold tracking-[-0.02em] text-[#6E1414]">
              From Farm to Pack
            </h2>
          </div>

          {/* 3-Column Frame: Elephant | 4-Step Timeline | Camel */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
            <div
              aria-hidden="true"
              className="hidden lg:flex lg:col-span-2 justify-center"
            >
              <div className="relative w-full max-w-[180px] aspect-[2304/1728]">
                <Image
                  src="/images/mithila2/elephant.png"
                  alt=""
                  fill
                  sizes="180px"
                  className="object-contain"
                />
              </div>
            </div>

            <div data-process-steps className="lg:col-span-8 relative">
              <div
                data-process-line
                aria-hidden="true"
                className="hidden md:block absolute top-7 left-[12%] right-[12%] h-px bg-[#6E1414]/35"
              />

              <div className="relative grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-5">
                {PROCESS_STEPS.map((step) => (
                  <div
                    key={step.id}
                    data-process-step
                    className="flex flex-col items-center text-center"
                  >
                    <span className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#6E1414]/55 bg-[#F4ECE0] text-[#6E1414] shadow-sm">
                      {step.icon}
                    </span>
                    <h3 className="mt-4 text-[0.92rem] font-semibold leading-[1.35] text-[#1E1B18]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[0.8rem] leading-[1.45] text-[#5A5147]">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div
              aria-hidden="true"
              className="hidden lg:flex lg:col-span-2 justify-center"
            >
              <div className="relative w-full max-w-[180px] aspect-[2304/1728]">
                <Image
                  src="/images/mithila2/camel.png"
                  alt=""
                  fill
                  sizes="180px"
                  className="object-contain -scale-x-100"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
