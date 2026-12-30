import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { MithilaDivider } from "./MithilaDivider";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";
import { STOCKIST_CITIES } from "@/lib/seoData";

interface CtaBannerSectionProps {
  onOpenFindNearYou: () => void;
}

export function CtaBannerSection({ onOpenFindNearYou }: CtaBannerSectionProps) {
  const bannerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !bannerRef.current) return;
    const { gsap, ScrollTrigger } = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-cta-copy]", {
        y: 16,
        duration: 0.6,
        ease: "power3.out",
        immediateRender: false,
        clearProps: "transform",
        scrollTrigger: {
          trigger: bannerRef.current,
          start: "top 86%",
          once: true,
        },
      });
      gsap.from("[data-cta-shelf]", {
        y: 20,
        duration: 0.72,
        delay: 0.08,
        ease: "power3.out",
        immediateRender: false,
        clearProps: "transform",
        scrollTrigger: {
          trigger: "[data-cta-shelf]",
          start: "top 92%",
          once: true,
        },
      });
      ScrollTrigger.refresh();
    }, bannerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={bannerRef}
      aria-labelledby="cta-banner-heading"
      className="relative overflow-x-clip paper-grain border-t border-[#6E1414]/12 pt-12 sm:pt-16 lg:pt-[4.25rem] pb-0"
    >
      <div
        data-cta-copy
        className="relative z-20 mx-auto max-w-[760px] px-5 sm:px-8 text-center"
      >
        <div className="flex items-center justify-center gap-2.5 text-[0.68rem] sm:text-[0.72rem] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#6E1414]">
          <span aria-hidden="true" className="h-px w-6 sm:w-8 bg-[#6E1414]/35" />
          <span>Stocked Across Jharkhand</span>
          <span aria-hidden="true" className="h-px w-6 sm:w-8 bg-[#6E1414]/35" />
        </div>

        <h2
          id="cta-banner-heading"
          className="mt-4 font-serif text-[2.05rem] sm:text-[2.75rem] lg:text-[3.25rem] font-bold leading-[1.08] tracking-[-0.025em] text-[#6E1414] text-balance"
        >
          Find POKHAR Near You
        </h2>

        <p className="mt-3.5 sm:mt-4 mx-auto max-w-[44ch] text-[0.94rem] sm:text-[1.03rem] leading-[1.65] text-[#5A5147] text-balance">
          Pick up all four slow-roasted Mithila makhana packs at trusted grocers
          and stockists across Jharkhand.
        </p>

        <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <button
            type="button"
            onClick={onOpenFindNearYou}
            className="group inline-flex items-center justify-center gap-2.5 rounded-[6px] bg-[#6E1414] px-6 sm:px-7 py-3 text-[0.9rem] font-semibold text-[#FAF5EC] shadow-[0_10px_24px_-12px_rgba(110,20,20,0.65)] transition-colors duration-200 hover:bg-[#831A1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1414] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4ECE0] cursor-pointer touch-manipulation"
          >
            <MapPin className="w-4 h-4 shrink-0 opacity-90" strokeWidth={2} aria-hidden="true" />
            <span>Find a Stockist</span>
            <ArrowRight
              className="w-4 h-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>

          <Link
            to="/contact"
            className="inline-flex items-center text-[0.88rem] font-medium text-[#1E1B18] underline underline-offset-[5px] decoration-[#6E1414]/35 transition-colors duration-200 hover:text-[#6E1414] hover:decoration-[#6E1414] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1414] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F4ECE0] rounded-sm py-1"
          >
            Wholesale &amp; Gifting
          </Link>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1 sm:gap-x-1.5 text-[0.78rem] sm:text-[0.82rem] text-[#5A5147]">
          <span className="w-full sm:w-auto sm:mr-1 font-medium text-[#5A5147]">
            Available in<span className="hidden sm:inline">:</span>
          </span>
          {STOCKIST_CITIES.map((entry, idx) => (
            <span key={entry.city} className="inline-flex items-center sm:gap-1.5">
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className="hidden sm:inline text-[#6E1414]/35 select-none"
                >
                  ·
                </span>
              )}
              <button
                type="button"
                onClick={onOpenFindNearYou}
                className="rounded-sm px-1 py-0.5 font-medium text-[#5A5147] transition-colors duration-200 hover:text-[#6E1414] hover:underline underline-offset-4 decoration-[#D8B45A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1414] cursor-pointer touch-manipulation"
              >
                {entry.city}
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* Panoramic Mithila product shelf: transparent upper half lets all four packs rise cleanly over the parchment */}
      <div className="relative mt-2 sm:mt-0 lg:-mt-2 w-full leading-[0]">
        {/* Full-bleed terracotta backdrop aligned strictly below the shelf horizon (y=429/857 ≈ 50.06%) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 top-[50.06%]"
          style={{
            background:
              "linear-gradient(180deg, #A35D3A 0%, #9E5936 74%, #B57655 100%)",
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(168,96,59,0.55) 0%, rgba(160,92,56,0) 28%, rgba(145,82,49,0) 72%, rgba(145,82,49,0.6) 100%)",
            }}
          />
        </div>

        <div
          data-cta-shelf
          className="relative z-10 mx-auto w-full max-w-[2000px] overflow-hidden"
        >
          <img
            src="/images/cta-shelf.webp"
            srcSet="/images/cta-shelf-640w.webp 640w, /images/cta-shelf-1200w.webp 1200w, /images/cta-shelf.webp 2000w"
            sizes="(min-width: 2000px) 2000px, 100vw"
            width={2000}
            height={857}
            alt="Four POKHAR makhana packs — Classic Salted, Plain Raw Makhana, Tangy Cheese, and Peri Peri — arranged on a hand-painted Mithila terracotta shelf with lotus blossoms, clay bowls, salt, cheese, and red chillies"
            loading="lazy"
            decoding="async"
            className="block w-full h-auto min-[2000px]:[mask-image:linear-gradient(90deg,transparent,black_3%,black_97%,transparent)]"
          />
        </div>
      </div>

      <MithilaDivider variant="footer" className="relative z-20 block" />
    </section>
  );
}
