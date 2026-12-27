import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { FlavourProduct, KOSHI_PRODUCTS } from "@/data/products";
import { MithilaDivider } from "./MithilaDivider";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";
import { getWebpSrc, getWebpSrcSet } from "@/lib/utils";

interface HeroSectionProps {
  onSelectProduct: (product: FlavourProduct) => void;
}

// Clean, upright studio shelf heights — all grounded naturally on one baseline
const PACK_STAGE_CONFIG = [
  {
    heightClass: "h-[240px]",
    cropWidthClass: "w-[112px]",
    objectPos: "47% 100%",
    zClass: "z-10",
    depthClass: "brightness-[0.99] contrast-[1.02]",
  }, // Classic Salted (trims stray side speckle margins)
  {
    heightClass: "h-[276px]",
    cropWidthClass: "",
    objectPos: "50% 100%",
    zClass: "z-20",
    depthClass: "brightness-[1.02] contrast-[1.03]",
  }, // Peri Peri (hero foreground)
  {
    heightClass: "h-[266px]",
    cropWidthClass: "",
    objectPos: "50% 100%",
    zClass: "z-30",
    depthClass: "brightness-[1.01] contrast-[1.03]",
  }, // Tangy Cheese (hero foreground)
  {
    heightClass: "h-[246px]",
    cropWidthClass: "",
    objectPos: "50% 100%",
    zClass: "z-10",
    depthClass: "brightness-[1.0] contrast-[1.04] saturate-[1.04]",
  }, // Plain Makhana packet
];

export function HeroSection({ onSelectProduct }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [hoveredProduct, setHoveredProduct] = useState<FlavourProduct | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current || window.innerWidth < 1024) {
      return;
    }
    const { gsap } = ensureGsap();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from("[data-hero-line]", {
        yPercent: 100,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
      })
        .from(
          "[data-hero-fade]",
          {
            y: 14,
            opacity: 0,
            duration: 0.55,
            stagger: 0.06,
          },
          "-=0.35"
        )
        .from(
          "[data-hero-jar]",
          {
            y: 26,
            opacity: 0,
            duration: 0.65,
            stagger: 0.07,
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

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion() || !stageRef.current || window.innerWidth < 1024)
      return;
    const { gsap } = ensureGsap();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(stageRef.current, {
      x: x * 10,
      y: y * 5,
      duration: 0.6,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    if (prefersReducedMotion() || !stageRef.current) return;
    const { gsap } = ensureGsap();
    gsap.to(stageRef.current, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: "power2.out",
    });
  };

  const haloColor = hoveredProduct?.archColor ?? "#D8B45A";

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden paper-grain pt-28"
    >
      {/* Atmospheric Harvest & Making Background Video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <video
          src="/videos/videoplayback.mp4"
          poster="/images/NEW22.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover object-center opacity-85"
        />
        <div
          style={{
            background:
              "linear-gradient(270deg, rgba(244,236,224,0.96) 0%, rgba(244,236,224,0.78) 32%, rgba(244,236,224,0.28) 60%, rgba(244,236,224,0) 85%)",
          }}
          className="absolute inset-0"
        />
      </div>

      {/* Decorative Botanical Branch (Bottom-Left) */}
      <div
        data-hero-branch
        aria-hidden="true"
        className="pointer-events-none block absolute bottom-8 -left-2 w-24 opacity-90 z-10"
      >
        <img
          src={getWebpSrc("/images/mithila2/branch.png")}
          srcSet={getWebpSrcSet("/images/mithila2/branch.png")}
          sizes="96px"
          width={900}
          height={1200}
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="relative mx-auto max-w-[1320px] px-10 pb-10">
        <div className="grid grid-cols-12 items-center gap-6">
          {/* Left Heritage Typography */}
          <div className="col-span-5 relative z-10 text-left pr-4">
            <h1 className="font-serif text-[4.25rem] font-bold tracking-[-0.02em] leading-[1.02] text-[#6E1414]">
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
              className="mt-5 text-[1.12rem] leading-[1.6] text-[#1E1B18]/85 max-w-md"
            >
              Hand-harvested lotus seeds from Bihar&apos;s Mithila ponds, slow-roasted in olive oil
              with real spices.
            </p>

            <div data-hero-fade className="mt-7 flex items-center justify-start">
              <Link
                to="/flavours"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-[#6E1414] px-8 py-3.5 text-[0.94rem] font-semibold text-[#F4ECE0] transition-all duration-300 hover:bg-[#831A1A] hover:-translate-y-0.5 shadow-[0_12px_24px_-12px_rgba(110,20,20,0.55)]"
              >
                <span>Explore Range</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </Link>
            </div>
          </div>

          {/* Centre-Right: Open, Borderless Studio Pack Arrangement */}
          <div ref={stageRef} className="lg:col-span-6 relative z-10 w-full flex flex-col items-center">
            <div className="relative w-full pt-8 pb-6 flex flex-col items-center">
              {/* Soft borderless ambient glow behind the 4 packs so labels pop cleanly over the video */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-2 bottom-4 rounded-full"
                style={{
                  background: `radial-gradient(ellipse 58% 60% at 50% 58%, ${
                    hoveredProduct?.archColor ?? "#D8B45A"
                  }22 0%, rgba(250,245,236,0.72) 48%, rgba(250,245,236,0) 76%)`,
                }}
              />

              {/* 4 Upright Packs — tight, cohesive grouping grounded on one natural baseline */}
              <div className="relative z-20 flex items-end justify-center gap-3.5">
                {KOSHI_PRODUCTS.map((product, index) => {
                  const cfg = PACK_STAGE_CONFIG[index] ?? {
                    heightClass: "h-[250px]",
                    cropWidthClass: "",
                    objectPos: "50% 100%",
                    zClass: "z-10",
                    depthClass: "",
                  };
                  const isDimmed = hoveredProduct && hoveredProduct.id !== product.id;

                  return (
                    <button
                      key={product.id}
                      type="button"
                      data-hero-jar
                      onClick={() => onSelectProduct(product)}
                      onMouseEnter={() => setHoveredProduct(product)}
                      onMouseLeave={() => setHoveredProduct(null)}
                      onFocus={() => setHoveredProduct(product)}
                      onBlur={() => setHoveredProduct(null)}
                      aria-label={`Inspect ${product.name} Roasted Makhana`}
                      className={`group relative flex shrink-0 flex-col items-center justify-end cursor-pointer focus:outline-none transition-opacity duration-300 ${cfg.zClass} ${
                        isDimmed ? "opacity-75" : "opacity-100"
                      } hover:z-40 focus-visible:z-40`}
                    >
                      <div
                        className={`relative ${cfg.heightClass} ${cfg.cropWidthClass} flex items-end justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-4 group-hover:scale-[1.06] ${
                          cfg.cropWidthClass ? "overflow-hidden" : ""
                        }`}
                      >
                        <img
                          src={getWebpSrc(product.image)}
                          srcSet={getWebpSrcSet(product.image)}
                          sizes="220px"
                          width={product.imageWidth}
                          height={product.imageHeight}
                          alt={`POKHAR Roasted Makhana — ${product.name}`}
                          loading="eager"
                          fetchPriority="high"
                          decoding="async"
                          style={
                            cfg.cropWidthClass
                              ? { objectPosition: cfg.objectPos }
                              : undefined
                          }
                          className={`${
                            cfg.cropWidthClass
                              ? "h-full w-full object-cover"
                              : "h-full w-auto object-contain"
                          } ${cfg.depthClass} drop-shadow-[0_14px_16px_rgba(30,27,24,0.28)] group-hover:brightness-105 group-hover:drop-shadow-[0_24px_26px_rgba(30,27,24,0.34)] transition-[filter] duration-300`}
                        />
                      </div>
                      {/* Tight natural contact shadow under each individual pack */}
                      <span
                        aria-hidden="true"
                        className="w-[78%] h-2 -mt-1 rounded-full bg-[#1E1B18]/42 blur-[4px] transition-all duration-500 group-hover:w-[62%] group-hover:opacity-55"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Single soft elliptical ground shadow beneath the whole group (no hard shelf bar) */}
              <div
                aria-hidden="true"
                className="pointer-events-none relative z-10 -mt-2 h-6 w-[84%] rounded-full"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(30,27,24,0.24) 0%, rgba(30,27,24,0.08) 52%, transparent 76%)",
                }}
              />
            </div>
          </div>

          <div aria-hidden="true" className="col-span-1" />
        </div>
      </div>

      {/* Right: Balanced Madhubani Figure */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none block absolute right-0 bottom-5 w-full max-w-[300px] opacity-95 z-10"
      >
        <img
          src={getWebpSrc("/images/homeImage.png")}
          srcSet={getWebpSrcSet("/images/homeImage.png")}
          sizes="300px"
          width={631}
          height={600}
          alt="Traditional Mithila greeting illustration"
          loading="eager"
          decoding="async"
          className="w-full h-auto object-contain"
        />
      </div>

      {/* Repeating Mithila Border Strip */}
      <MithilaDivider variant="triangle" />
    </section>
  );
}
