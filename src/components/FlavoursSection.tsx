"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { KOSHI_PRODUCTS, FlavourProduct } from "@/data/products";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

interface FlavoursSectionProps {
  onSelectProduct: (product: FlavourProduct) => void;
}

export function FlavoursSection({ onSelectProduct }: FlavoursSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const { gsap, ScrollTrigger } = ensureGsap();

    const ctx = gsap.context(() => {
      gsap.from("[data-range-card]", {
        y: 26,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        immediateRender: false,
        clearProps: "transform",
        scrollTrigger: {
          trigger: "[data-range-grid]",
          start: "top 88%",
          once: true,
        },
      });

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="our-range"
      ref={sectionRef}
      className="relative overflow-hidden paper-grain py-14 sm:py-18"
    >
      {/* Flanking Mithila Flowering Branches */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-8 -left-2 w-24 xl:w-28 opacity-90"
      >
        <Image
          src="/images/mithila2/branch.png"
          alt=""
          width={1728}
          height={2304}
          className="w-full h-auto object-contain"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-8 -right-2 w-24 xl:w-28 opacity-90"
      >
        <Image
          src="/images/mithila2/branch.png"
          alt=""
          width={1728}
          height={2304}
          className="w-full h-auto object-contain -scale-x-100"
        />
      </div>

      <div className="relative mx-auto max-w-[1260px] px-6 sm:px-10">
        {/* Centered Header */}
        <div className="text-center max-w-xl mx-auto">
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-12 sm:w-16 bg-[#6E1414]/40" />
            <h2 className="font-serif text-[2.25rem] sm:text-[2.8rem] font-bold tracking-[-0.02em] text-[#6E1414]">
              Our Range
            </h2>
            <span className="h-px w-12 sm:w-16 bg-[#6E1414]/40" />
          </div>
          <p className="mt-2 text-[0.98rem] text-[#1E1B18]/80">
            Four delicious ways to enjoy slow-roasted makhana.
          </p>
        </div>

        {/* 4 Arched Flavour Cards */}
        <div
          data-range-grid
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {KOSHI_PRODUCTS.map((product) => (
            <article
              key={product.id}
              data-range-card
              onClick={() => onSelectProduct(product)}
              className="group relative flex flex-col justify-between rounded-xl border border-[#6E1414]/15 bg-[#FAF5EC] p-4 shadow-[0_10px_26px_-14px_rgba(30,27,24,0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#6E1414]/35 hover:shadow-[0_18px_36px_-14px_rgba(110,20,20,0.22)] cursor-pointer"
            >
              {/* Pointed Mithila Arch Backdrop */}
              <div className="relative pt-1 px-1">
                <div
                  style={{ backgroundColor: product.archColor }}
                  className="relative mx-auto aspect-[4/4.3] w-full rounded-t-[999px] border-t-2 border-x-2 border-[#D8B45A]/55 overflow-hidden flex items-end justify-center pt-10 pb-2"
                >
                  {/* Subtle Lotus Emblem at Arch Apex */}
                  <div className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 w-10 h-10 opacity-35">
                    <Image
                      src="/images/mithila2/lotus.png"
                      alt=""
                      fill
                      sizes="40px"
                      className="object-contain brightness-150"
                    />
                  </div>

                  {/* Real KOSHI Jar */}
                  <div className="relative w-[62%] h-[88%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:scale-[1.04]">
                    <Image
                      src={product.image}
                      alt={`POKHAR Roasted Makhana — ${product.name}`}
                      fill
                      sizes="(max-width: 640px) 60vw, (max-width: 1024px) 32vw, 18vw"
                      className="object-contain drop-shadow-[0_12px_16px_rgba(0,0,0,0.28)]"
                    />
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="mt-4 px-1 pb-1 flex items-end justify-between gap-3">
                <div>
                  <h3 className="font-serif text-[1.22rem] font-bold text-[#1E1B18]">
                    {product.shortName}
                  </h3>
                  <p className="mt-1 text-[0.84rem] leading-[1.45] text-[#5A5147] line-clamp-2">
                    {product.tagline}.
                  </p>
                  <p className="mt-2 text-[0.74rem] font-semibold uppercase tracking-[0.12em] text-[#6E1414]">
                    {product.netWeight}
                    {product.nutritionPer100g ? ` · ${product.nutritionPer100g.protein} Protein` : ""}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectProduct(product);
                  }}
                  aria-label={`View ${product.name} details`}
                  className="shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#6E1414] text-[#F4ECE0] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:bg-[#831A1A] cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
