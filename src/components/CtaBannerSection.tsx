"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { MithilaDivider } from "./MithilaDivider";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

interface CtaBannerSectionProps {
  onOpenFindNearYou: () => void;
}

export function CtaBannerSection({ onOpenFindNearYou }: CtaBannerSectionProps) {
  const bannerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !bannerRef.current) return;
    const { gsap, ScrollTrigger } = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-cta-banner]", {
        y: 20,
        duration: 0.75,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: bannerRef.current,
          start: "top 88%",
          once: true,
        },
      });
      ScrollTrigger.refresh();
    }, bannerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={bannerRef} className="paper-grain pt-2 pb-0">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 pb-12 sm:pb-14">
        <div
          data-cta-banner
          className="relative overflow-hidden rounded-2xl border border-[#D8B45A]/35 bg-[#6E1414] text-[#F4ECE0] px-6 py-8 sm:px-12 sm:py-10 shadow-[0_18px_40px_-16px_rgba(110,20,20,0.45)]"
        >
          {/* Subtle Right Lotus Emblem */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute right-6 top-1/2 -translate-y-1/2 w-24 opacity-25"
          >
            <Image
              src="/images/mithila2/lotus.png"
              alt=""
              width={2048}
              height={2048}
              className="w-full h-auto object-contain"
            />
          </div>

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
            <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
              <div className="relative w-20 h-24 sm:w-24 sm:h-28 shrink-0">
                <Image
                  src="/images/mithila2/vase.png"
                  alt="Hand-painted Mithila terracotta vase"
                  fill
                  sizes="96px"
                  className="object-contain drop-shadow-[0_10px_14px_rgba(0,0,0,0.3)]"
                />
              </div>

              <div>
                <h2 className="font-serif text-[1.75rem] sm:text-[2.2rem] font-bold tracking-[-0.02em] text-[#F4ECE0]">
                  Ready to try POKHAR?
                </h2>
                <p className="mt-1.5 text-[0.95rem] text-[#F4ECE0]/82 max-w-md">
                  Find all four slow-roasted flavours at select gourmet grocers and stockists near
                  you.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <div className="hidden lg:block relative w-28 h-20 overflow-hidden rounded-lg border border-[#D8B45A]/50 mr-2">
                <Image
                  src="/images/our-story.jpg"
                  alt="Roasted makhana and natural spices"
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>

              <button
                type="button"
                onClick={onOpenFindNearYou}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#F4ECE0] px-7 py-3 text-[0.9rem] font-semibold text-[#6E1414] transition-colors hover:bg-[#D8B45A] hover:text-[#1E1B18] cursor-pointer"
              >
                <span>Find Near You</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Mithila Border Strip */}
      <MithilaDivider variant="footer" />
    </section>
  );
}
