"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FlavourProduct, KOSHI_PRODUCTS } from "@/data/products";
import { MithilaDivider } from "./MithilaDivider";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

interface HeroSectionProps {
  onSelectProduct: (product: FlavourProduct) => void;
}

export function HeroSection({ onSelectProduct }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const { gsap, ScrollTrigger } = ensureGsap();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from("[data-hero-eyebrow]", {
        y: 12,
        opacity: 0,
        duration: 0.5,
      })
        .from(
          "[data-hero-line]",
          {
            yPercent: 100,
            opacity: 0,
            duration: 0.8,
            stagger: 0.09,
          },
          "-=0.25"
        )
        .from(
          "[data-hero-fade]",
          {
            y: 14,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
          },
          "-=0.45"
        )
        .from(
          "[data-hero-jar]",
          {
            y: 28,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
            clearProps: "transform",
          },
          "-=0.5"
        )
        .from(
          "[data-hero-woman]",
          {
            x: 24,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.6"
        );

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden paper-grain pt-24 sm:pt-28 lg:pt-32"
    >
      {/* Decorative Botanical Branch (Bottom-Left) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute bottom-8 -left-2 w-20 lg:w-24 opacity-90"
      >
        <Image
          src="/images/mithila2/branch.png"
          alt=""
          width={1728}
          height={2304}
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="relative mx-auto max-w-[1320px] px-6 sm:px-10 pb-8 sm:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4">
          {/* Left Heritage Typography */}
          <div className="lg:col-span-4 relative z-10">
            <div
              data-hero-eyebrow
              className="flex items-center gap-3 text-[0.74rem] font-semibold uppercase tracking-[0.24em] text-[#1E1B18]/80 mb-4"
            >
              <span className="h-px w-8 bg-[#6E1414]/50" />
              <span>Roasted Makhana</span>
              <span className="h-px w-8 bg-[#6E1414]/50" />
            </div>

            <h1 className="font-serif text-[2.75rem] sm:text-[3.5rem] xl:text-[4.1rem] font-bold tracking-[-0.02em] leading-[1.03] text-[#6E1414]">
              <span className="block overflow-hidden">
                <span data-hero-line className="block">
                  Makhana
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-hero-line className="block">
                  from Bihar
                </span>
              </span>
            </h1>

            <p
              data-hero-fade
              className="mt-4 text-[1.02rem] sm:text-[1.08rem] leading-[1.65] text-[#1E1B18]/85 max-w-sm"
            >
              Tradition, nutrition and crunch in every bite.
            </p>

            <div
              data-hero-fade
              className="mt-6 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/flavours"
                className="group inline-flex items-center gap-3 rounded-full bg-[#6E1414] px-7 py-3.5 text-[0.9rem] font-semibold text-[#F4ECE0] transition-all duration-300 hover:bg-[#831A1A] hover:-translate-y-0.5"
              >
                <span>Explore Range</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </Link>
            </div>

            <p
              data-hero-fade
              className="mt-6 text-[0.76rem] font-medium uppercase tracking-[0.16em] text-[#5A5147]"
            >
              145 g Jars · 8.3–8.8g Protein / 100g · 0g Trans Fat
            </p>
          </div>

          {/* Centre: 4 Real KOSHI Jars on Warm Radial Glow */}
          <div className="lg:col-span-6 relative z-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-6 bottom-2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,250,240,0.9)_0%,rgba(232,216,191,0.35)_60%,transparent_80%)]"
            />
            <div className="relative mx-auto max-w-[640px]">
              <div className="grid grid-cols-2 sm:grid-cols-4 items-end gap-4 sm:gap-3.5 px-2 sm:px-3">
                {KOSHI_PRODUCTS.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    data-hero-jar
                    onClick={() => onSelectProduct(product)}
                    aria-label={`Inspect ${product.name} Roasted Makhana`}
                    className="group relative flex flex-col items-center cursor-pointer focus:outline-none"
                  >
                    <div className="relative w-full aspect-[640/1480] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-3">
                      <Image
                        src={product.image}
                        alt={`POKHAR Roasted Makhana — ${product.name}`}
                        fill
                        priority
                        sizes="(max-width: 640px) 23vw, (max-width: 1024px) 18vw, 150px"
                        className="object-contain drop-shadow-[0_14px_14px_rgba(30,27,24,0.22)]"
                      />
                    </div>
                    <span
                      aria-hidden="true"
                      className="w-[74%] h-2.5 -mt-2 rounded-full bg-[#1E1B18]/28 blur-[4px] transition-all duration-500 group-hover:w-[60%] group-hover:opacity-60"
                    />
                  </button>
                ))}
              </div>
              <div className="mt-1 h-[2px] w-full bg-gradient-to-r from-transparent via-[#6E1414]/25 to-transparent" />
            </div>
          </div>

          {/* Right: Mithila Woman + Flying Bird Inside Container */}
          <div
            data-hero-woman
            aria-hidden="true"
            className="hidden lg:flex lg:col-span-2 relative flex-col items-end justify-end self-end -mb-12"
          >
            <div className="relative w-14 mb-1 mr-10 opacity-90">
              {/* <Image
                src="/images/mithila2/bird.png"
                alt=""
                width={2048}
                height={2048}
                className="w-full h-auto object-contain -scale-x-100"
              /> */}
            </div>
            <div className="relative w-full max-w-[215px]">
              <Image
                // src="/images/mithila2/woman-namaste.png"
                src="/images/homeImage.png"
                alt="Traditional Mithila greeting illustration"
                width={1728}
                height={2304}
                priority
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Repeating Mithila Border Strip */}
      <MithilaDivider variant="triangle" />
    </section>
  );
}
