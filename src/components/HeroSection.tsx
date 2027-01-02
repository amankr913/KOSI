import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { FlavourProduct } from "@/data/products";
import { MithilaDivider } from "./MithilaDivider";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

interface HeroSectionProps {
  onSelectProduct?: (product: FlavourProduct) => void;
}

export function HeroSection({ onSelectProduct: _onSelectProduct }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current || window.innerWidth < 1024) {
      return;
    }
    const { gsap } = ensureGsap();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from("[data-hero-line]", {
        yPercent: 18,
        duration: 0.65,
        stagger: 0.06,
        clearProps: "transform",
      })
        .from(
          "[data-hero-fade]",
          {
            y: 10,
            duration: 0.5,
            stagger: 0.05,
            clearProps: "transform",
          },
          "-=0.35"
        )
        .from(
          "[data-hero-stage]",
          {
            y: 16,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "all",
          },
          "-=0.4"
        );

      gsap.to("[data-hero-branch]", {
        rotation: 2.2,
        transformOrigin: "bottom left",
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden paper-grain pt-20 sm:pt-24 lg:pt-24 min-h-[calc(100svh-2rem)] flex flex-col justify-between"
    >
      {/* Decorative Botanical Branch (Bottom-Left) */}
      <div
        data-hero-branch
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute bottom-9 -left-2 w-40 xl:w-52 opacity-40 z-0"
      >
        <img
          src="/images/1.svg"
          width={1366}
          height={768}
          alt=""
          loading="eager"
          decoding="async"
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="relative z-10 flex-1 flex items-center mx-auto w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 py-6 sm:py-8 lg:py-10">
        <div className="grid w-full grid-cols-1 lg:grid-cols-12 items-center gap-6 sm:gap-7 lg:gap-4">
          {/* Left Heritage Typography */}
          <div className="lg:col-span-5 relative z-10 text-center lg:text-left lg:pr-4">
            <h1 className="font-serif text-[2.75rem] sm:text-[3.6rem] lg:text-[3.5rem] xl:text-[4.25rem] font-bold tracking-[-0.02em] leading-[1.03] text-[#6E1414]">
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
              className="mt-4 sm:mt-5 text-[0.98rem] sm:text-[1.08rem] lg:text-[1.12rem] leading-[1.6] text-[#1E1B18]/85 max-w-[34ch] sm:max-w-md mx-auto lg:mx-0 text-balance"
            >
              Hand-harvested lotus seeds from Bihar&apos;s Mithila ponds, slow-roasted in olive oil
              with real spices.
            </p>

            <div data-hero-fade className="mt-6 sm:mt-7 flex items-center justify-center lg:justify-start">
              <Link
                to="/flavours"
                className="group inline-flex items-center gap-3 rounded-full bg-[#6E1414] px-7 sm:px-8 py-3 sm:py-3.5 text-[0.92rem] sm:text-[0.94rem] font-semibold text-[#F4ECE0] transition-all duration-300 hover:bg-[#831A1A] hover:-translate-y-0.5 shadow-[0_12px_24px_-12px_rgba(110,20,20,0.55)]"
              >
                <span>Explore Range</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </Link>
            </div>
          </div>

          {/* Right: Complete 4-Product Hero Showcase (hero.png / optimized hero.webp) */}
          <div
            data-hero-stage
            className="lg:col-span-7 relative z-10 w-full flex items-center justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[540px] sm:max-w-[660px] lg:max-w-[780px] flex items-center justify-center">
              {/* Soft borderless ambient glow behind the pedestals so packs pop cleanly over the video */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2 inset-y-4 rounded-full"
                style={{
                  background:
                    "radial-gradient(ellipse 60% 58% at 50% 55%, rgba(216,180,90,0.16) 0%, rgba(250,245,236,0.68) 46%, rgba(250,245,236,0) 76%)",
                }}
              />

              {/* Trim empty right 14% padding (incl. corner sparkle) so pedestals sit optically dead-center */}
              <div className="relative z-10 w-full aspect-[1204/837] overflow-hidden drop-shadow-[0_18px_28px_rgba(30,27,24,0.22)]">
                <img
                  src="/images/hero.webp"
                  srcSet="/images/hero-320w.webp 320w, /images/hero-640w.webp 640w, /images/hero.webp 1400w"
                  sizes="(max-width: 639px) 94vw, (max-width: 1023px) 660px, 760px"
                  width={1400}
                  height={837}
                  alt="POKHAR Roasted Makhana full range — Classic Salted, Plain Makhana, Tangy Cheese, and Peri Peri displayed on stone pedestals with roasted lotus seeds"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="block w-[116.28%] max-w-none h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute bottom-9 -right-2 w-72 xl:w-[440px] opacity-35 z-0"
      >
        <img
          src="/images/hero2.svg"
          width={1366}
          height={768}
          alt=""
          loading="eager"
          decoding="async"
          className="w-full h-auto object-contain"
        />
      </div>

      {/* Repeating Mithila Border Strip */}
      <MithilaDivider
        variant="triangle"
        className="relative z-20 shrink-0"
      />
    </section>
  );
}
