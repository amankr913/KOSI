import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Minus,
  Sprout,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { KOSHI_PRODUCTS, type FlavourProduct } from "@/data/products";
import { BLOG_POSTS } from "@/data/blogs";
import { CONTACT_EMAIL, STOCKIST_CITIES } from "@/lib/seoData";
import { KoshiLogo } from "@/components/KoshiLogo";
import { ProductImage } from "@/components/ProductImage";

interface NavigationMenu4Props {
  onOpenFindNearYou?: () => void;
  onSelectProduct?: (product: FlavourProduct) => void;
}

type MegaKey = "range" | "story" | null;

const FLAVOUR_CUES: Record<string, { index: string; note: string; glow: string }> = {
  "classic-salted": {
    index: "01",
    note: "Salt & Pepper",
    glow: "rgba(96, 132, 82, 0.38)",
  },
  "peri-peri": {
    index: "02",
    note: "Chilli & Mango",
    glow: "rgba(182, 52, 46, 0.42)",
  },
  cheese: {
    index: "03",
    note: "Savoury Cheese",
    glow: "rgba(216, 154, 43, 0.38)",
  },
  unflavoured: {
    index: "04",
    note: "Unseasoned",
    glow: "rgba(216, 180, 90, 0.28)",
  },
};

const STORY_LINKS = [
  {
    href: "/our-story",
    label: "The Goodness of Bihar",
    desc: "Mithila wetland heritage & Euryale ferox origin",
    icon: Leaf,
  },
  {
    href: "/process",
    label: "From Farm to Pack",
    desc: "Underwater harvest to olive oil slow-roast",
    icon: Sprout,
  },
  {
    href: "/blog",
    label: "POKHAR Journal",
    desc: "Harvest notes, nutrition & everyday snacking",
    icon: BookOpen,
  },
  {
    href: "/contact",
    label: "Contact & Wholesale",
    desc: "Retail stockists, gifting & nutrition questions",
    icon: Mail,
  },
] as const;

export default function NavigationMenu4({
  onOpenFindNearYou,
  onSelectProduct,
}: NavigationMenu4Props) {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<MegaKey>(null);
  const [activeProductId, setActiveProductId] = useState<string>(KOSHI_PRODUCTS[0].id);
  const [activeStoryHref, setActiveStoryHref] = useState<string>(STORY_LINKS[0].href);

  // Mobile full-screen drawer + accordions
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<MegaKey>(null);

  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);

  const activeProduct =
    KOSHI_PRODUCTS.find((p) => p.id === activeProductId) ?? KOSHI_PRODUCTS[0];
  const activeCue = FLAVOUR_CUES[activeProduct.id] ?? {
    index: "01",
    note: "Roasted Makhana",
    glow: "rgba(216, 180, 90, 0.3)",
  };

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 150);
  };

  const openMega = (key: MegaKey) => {
    clearCloseTimer();
    setOpenMenu(key);
  };

  useEffect(() => () => clearCloseTimer(), []);

  // Track scroll state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setOpenMenu(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Close desktop mega menu on Escape or outside click
  useEffect(() => {
    if (!openMenu) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [openMenu]);

  // Mobile drawer: scroll lock + focus trap + Escape + focus restore
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    mobileCloseRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        return;
      }
      if (e.key === "Tab" && mobileDrawerRef.current) {
        const focusable = Array.from(
          mobileDrawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      mobileToggleRef.current?.focus();
    };
  }, [mobileMenuOpen]);

  const isRangeRoute = pathname === "/flavours";
  const isStoryRoute = pathname === "/our-story";
  const isProcessRoute = pathname === "/process";
  const isBlogRoute = pathname.startsWith("/blog");
  const isContactRoute = pathname === "/contact";

  const handleOpenProduct = (product: FlavourProduct) => {
    setOpenMenu(null);
    setMobileMenuOpen(false);
    onSelectProduct?.(product);
  };

  const handleOpenStockists = () => {
    setOpenMenu(null);
    setMobileMenuOpen(false);
    onOpenFindNearYou?.();
  };

  return (
    <>
      {/* Slim Heritage Announcement Ribbon (scrolls away cleanly above sticky header) */}
      <div className="relative z-40 bg-[#6E1414] text-[#F4ECE0] border-b border-[#D8B45A]/30">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-center text-center">
          <p className="text-[0.72rem] font-medium tracking-[0.06em] truncate">
            <span className="text-[#D8B45A] font-semibold">Mithila, Bihar</span>
            <span className="mx-2 opacity-45" aria-hidden="true">·</span>
            <span>Slow-Roasted in Olive Oil</span>
            <span className="hidden sm:inline mx-2 opacity-45" aria-hidden="true">·</span>
            <span className="hidden sm:inline opacity-90">Available Across Jharkhand</span>
          </p>
        </div>
      </div>

      {/* Main Sticky Architectural Header (64px mobile / 72px desktop — matches page offsets) */}
      <header
        ref={headerRef}
        onMouseLeave={scheduleClose}
        className={cn(
          "sticky top-0 -mb-[64px] lg:-mb-[72px] inset-x-0 z-40 transition-[background-color,border-color,box-shadow] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled || openMenu !== null || mobileMenuOpen
            ? "bg-[#F4ECE0]/96 backdrop-blur-md border-b border-[#6E1414]/15 shadow-[0_8px_28px_-20px_rgba(30,27,24,0.32)]"
            : "bg-[#F4ECE0]/72 backdrop-blur-sm border-b border-[#1E1B18]/10"
        )}
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 h-[64px] lg:h-[72px] flex items-center justify-between gap-4">
          {/* Left Group: Original Logo + Rox-style Horizontal Navigation Rail */}
          <div className="flex items-center gap-6 lg:gap-9 min-w-0">
            <Link
              to="/"
              aria-label="POKHAR Home"
              onClick={() => setOpenMenu(null)}
              className="inline-flex items-center rounded-sm shrink-0 origin-left scale-90 sm:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1414] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F4ECE0]"
            >
              <KoshiLogo />
            </Link>

            <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
              <button
                type="button"
                aria-expanded={openMenu === "range"}
                aria-controls="mega-panel-range"
                onMouseEnter={() => openMega("range")}
                onFocus={() => openMega("range")}
                onClick={() => setOpenMenu((prev) => (prev === "range" ? null : "range"))}
                className={cn(
                  "inline-flex h-9 items-center gap-1.5 rounded-[6px] px-3 text-[0.88rem] font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1414]",
                  openMenu === "range"
                    ? "bg-[#E9DEC9] text-[#6E1414]"
                    : isRangeRoute
                      ? "text-[#6E1414]"
                      : "text-[#1E1B18] hover:bg-[#E9DEC9]/65 hover:text-[#6E1414]"
                )}
              >
                <span>Our Range</span>
                {openMenu === "range" ? (
                  <Minus className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 opacity-65" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                aria-expanded={openMenu === "story"}
                aria-controls="mega-panel-story"
                onMouseEnter={() => openMega("story")}
                onFocus={() => openMega("story")}
                onClick={() => setOpenMenu((prev) => (prev === "story" ? null : "story"))}
                className={cn(
                  "inline-flex h-9 items-center gap-1.5 rounded-[6px] px-3 text-[0.88rem] font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1414]",
                  openMenu === "story"
                    ? "bg-[#E9DEC9] text-[#6E1414]"
                    : isStoryRoute
                      ? "text-[#6E1414]"
                      : "text-[#1E1B18] hover:bg-[#E9DEC9]/65 hover:text-[#6E1414]"
                )}
              >
                <span>Our Story</span>
                {openMenu === "story" ? (
                  <Minus className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 opacity-65" aria-hidden="true" />
                )}
              </button>

              <Link
                to="/process"
                onMouseEnter={() => setOpenMenu(null)}
                className={cn(
                  "inline-flex h-9 items-center rounded-[6px] px-3 text-[0.88rem] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1414]",
                  isProcessRoute
                    ? "text-[#6E1414] bg-[#E9DEC9]/55"
                    : "text-[#1E1B18] hover:bg-[#E9DEC9]/65 hover:text-[#6E1414]"
                )}
              >
                Process
              </Link>

              <Link
                to="/blog"
                onMouseEnter={() => setOpenMenu(null)}
                className={cn(
                  "inline-flex h-9 items-center rounded-[6px] px-3 text-[0.88rem] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1414]",
                  isBlogRoute
                    ? "text-[#6E1414] bg-[#E9DEC9]/55"
                    : "text-[#1E1B18] hover:bg-[#E9DEC9]/65 hover:text-[#6E1414]"
                )}
              >
                Blog
              </Link>
            </nav>
          </div>

          {/* Right Group: Subtle Utility Link + Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              to="/contact"
              onMouseEnter={() => setOpenMenu(null)}
              className={cn(
                "hidden lg:inline-flex h-9 items-center rounded-[6px] px-3 text-[0.88rem] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1414]",
                isContactRoute
                  ? "text-[#6E1414] bg-[#E9DEC9]/55"
                  : "text-[#1E1B18] hover:bg-[#E9DEC9]/65 hover:text-[#6E1414]"
              )}
            >
              Contact
            </Link>

            <button
              type="button"
              onClick={handleOpenStockists}
              aria-label="Find POKHAR near you"
              className="inline-flex h-9 sm:h-10 items-center justify-center gap-2 rounded-[6px] bg-[#6E1414] px-3 sm:px-4 text-[0.84rem] font-semibold text-[#F4ECE0] transition-colors duration-200 hover:bg-[#831A1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1414] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4ECE0] cursor-pointer touch-manipulation"
            >
              <MapPin className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#D8B45A]" strokeWidth={2} />
              <span className="hidden sm:inline">Find Near You</span>
            </button>

            <button
              ref={mobileToggleRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-[#6E1414]/25 bg-[#FAF5EC]/90 text-[#1E1B18] hover:bg-[#E9DEC9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1414] cursor-pointer touch-manipulation"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Desktop 3-Column Mega Menu Dropdown Container (Rox layout in POKHAR warm heritage palette) */}
        <div
          onMouseEnter={clearCloseTimer}
          onMouseLeave={scheduleClose}
          className={cn(
            "hidden lg:block absolute inset-x-0 top-full pt-2.5 px-6 lg:px-8 transition-[opacity,transform] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            openMenu !== null
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-2 pointer-events-none"
          )}
        >
          <div className="mx-auto max-w-[1160px] rounded-[8px] border border-[#6E1414]/20 bg-[#FAF5EC] shadow-[0_28px_60px_-24px_rgba(30,27,24,0.34)] overflow-hidden">
            {/* OUR RANGE MEGA MENU */}
            <div
              id="mega-panel-range"
              role="region"
              aria-label="Our Range menu"
              hidden={openMenu !== "range"}
              className="grid grid-cols-12"
            >
              {/* Col 1: Lit Editorial Feature Card */}
              <div className="col-span-4 relative overflow-hidden bg-[#4A0D0D] text-[#F4ECE0] p-6 flex flex-col justify-between min-h-[340px]">
                <div
                  aria-hidden="true"
                  style={{
                    background: `radial-gradient(ellipse 85% 70% at 62% 52%, ${activeCue.glow} 0%, rgba(74,13,13,0) 72%)`,
                  }}
                  className="pointer-events-none absolute inset-0"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-[4px] border border-[#D8B45A]/22"
                />

                <div className="relative z-10">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#D8B45A] tabular-nums">
                    No. {activeCue.index} · {activeCue.note}
                  </p>
                  <p className="mt-1.5 font-serif text-[1.6rem] font-bold leading-[1.12] tracking-[-0.02em] text-[#F4ECE0]">
                    {activeProduct.shortName}
                  </p>
                </div>

                <div className="relative z-10 my-3 h-[168px] flex items-center justify-center">
                  <ProductImage
                    product={activeProduct}
                    sizes="180px"
                    loading="eager"
                  />
                </div>

                <div className="relative z-10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleOpenProduct(activeProduct)}
                    className="inline-flex items-center gap-2 rounded-[5px] bg-[#FAF5EC] px-4 py-2 text-[0.8rem] font-semibold text-[#6E1414] transition-colors hover:bg-[#D8B45A] hover:text-[#1E1B18] cursor-pointer"
                  >
                    <span>View {activeProduct.netWeight} Pack</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Col 2 & Col 3: Categories Rail + Specs + Bottom Utility Bar */}
              <div className="col-span-8 flex flex-col justify-between bg-[#FAF5EC]">
                <div className="grid grid-cols-12 flex-1 divide-x divide-[#1E1B18]/10">
                  {/* Col 2: Interactive Flavour Categories */}
                  <div className="col-span-5 p-5">
                    <p className="px-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#5A5147] mb-2.5">
                      Flavours
                    </p>
                    <ul className="space-y-1">
                      {KOSHI_PRODUCTS.map((product) => {
                        const cue = FLAVOUR_CUES[product.id];
                        const isActive = product.id === activeProduct.id;
                        return (
                          <li key={product.id}>
                            <button
                              type="button"
                              onMouseEnter={() => setActiveProductId(product.id)}
                              onFocus={() => setActiveProductId(product.id)}
                              onClick={() => handleOpenProduct(product)}
                              className={cn(
                                "w-full flex items-center justify-between gap-2 rounded-[5px] px-2.5 py-2.5 text-left transition-colors cursor-pointer",
                                isActive
                                  ? "bg-[#E9DEC9] text-[#1E1B18]"
                                  : "text-[#1E1B18]/85 hover:bg-[#E9DEC9]/55"
                              )}
                            >
                              <span className="flex items-center gap-2.5 min-w-0">
                                <span
                                  aria-hidden="true"
                                  style={{ backgroundColor: product.archColor }}
                                  className="h-2.5 w-2.5 rounded-full shrink-0"
                                />
                                <span className="text-[0.88rem] font-semibold truncate">
                                  {product.shortName}
                                </span>
                              </span>
                              <span className="text-[0.72rem] font-medium text-[#5A5147] tabular-nums shrink-0">
                                {cue?.index ?? ""} · {product.netWeight}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Col 3: Active Flavour Facts & Details (2-column grid matching Rox right panel) */}
                  <div className="col-span-7 p-5 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#5A5147] mb-2.5">
                        At a Glance — {activeProduct.shortName}
                      </p>
                      <p className="text-[0.84rem] leading-[1.55] text-[#1E1B18]/82">
                        {activeProduct.description}
                      </p>

                      <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-2.5 border-t border-[#1E1B18]/10 pt-3.5 text-[0.8rem]">
                        {activeProduct.nutritionPer100g ? (
                          <>
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-[#5A5147]">Protein / 100g</span>
                              <span className="font-semibold text-[#1E1B18] tabular-nums">
                                {activeProduct.nutritionPer100g.protein}
                              </span>
                            </div>
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-[#5A5147]">Fibre / 100g</span>
                              <span className="font-semibold text-[#1E1B18] tabular-nums">
                                {activeProduct.nutritionPer100g.fibre}
                              </span>
                            </div>
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-[#5A5147]">Energy / 100g</span>
                              <span className="font-semibold text-[#1E1B18] tabular-nums">
                                {activeProduct.nutritionPer100g.energy}
                              </span>
                            </div>
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-[#5A5147]">Trans Fat</span>
                              <span className="font-semibold text-[#1E1B18] tabular-nums">
                                {activeProduct.nutritionPer100g.transFat}
                              </span>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-[#5A5147]">Pack Size</span>
                              <span className="font-semibold text-[#1E1B18] tabular-nums">
                                {activeProduct.netWeight}
                              </span>
                            </div>
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-[#5A5147]">Ingredient</span>
                              <span className="font-semibold text-[#1E1B18]">Lotus Seeds</span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#1E1B18]/10 text-[0.78rem]">
                      <div>
                        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#5A5147]">
                          Best With
                        </p>
                        <p className="mt-0.5 text-[#1E1B18] leading-snug line-clamp-2">
                          {activeProduct.pairing}
                        </p>
                      </div>
                      <div>
                        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#5A5147]">
                          Dietary
                        </p>
                        <p className="mt-0.5 text-[#1E1B18] leading-snug">
                          100% Vegetarian
                          {activeProduct.allergenAdvice ? (
                            <span className="block text-[0.72rem] text-[#6E1414]">
                              {activeProduct.allergenAdvice}
                            </span>
                          ) : null}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Utility Bar (mirrors Rox footer links bar) */}
                <div className="border-t border-[#1E1B18]/12 bg-[#F4ECE0]/70 px-5 py-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-[0.76rem]">
                  <div className="flex items-center gap-4">
                    <span className="text-[#5A5147]">Explore:</span>
                    <Link
                      to="/flavours"
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex items-center gap-0.5 font-semibold text-[#1E1B18] hover:text-[#6E1414]"
                    >
                      <span>All Flavours</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/process"
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex items-center gap-0.5 font-semibold text-[#1E1B18] hover:text-[#6E1414]"
                    >
                      <span>Process</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[#5A5147]">Stockists:</span>
                    {STOCKIST_CITIES.map((c) => (
                      <button
                        key={c.city}
                        type="button"
                        onClick={handleOpenStockists}
                        className="font-medium text-[#1E1B18] hover:text-[#6E1414] cursor-pointer"
                      >
                        {c.city}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* OUR STORY MEGA MENU */}
            <div
              id="mega-panel-story"
              role="region"
              aria-label="Our Story menu"
              hidden={openMenu !== "story"}
              className="grid grid-cols-12"
            >
              {/* Col 1: Heritage Image Card */}
              <div className="col-span-4 relative overflow-hidden bg-[#4A0D0D] text-[#F4ECE0] min-h-[320px] flex flex-col justify-end p-6">
                <img
                  src="/images/about-makhana.webp"
                  alt=""
                  aria-hidden="true"
                  width={1152}
                  height={864}
                  className="absolute inset-0 h-full w-full object-cover opacity-55"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#3B0A0A] via-[#3B0A0A]/55 to-[#3B0A0A]/20"
                />
                <div className="relative z-10">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#D8B45A]">
                    Mithila, Bihar
                  </p>
                  <p className="mt-1.5 font-serif text-[1.55rem] font-bold leading-[1.15]">
                    The Goodness of Bihar
                  </p>
                  <p className="mt-2 text-[0.82rem] leading-[1.5] text-[#F4ECE0]/85">
                    Hand-harvested Euryale ferox lotus seeds, slow-roasted in olive oil.
                  </p>
                  <Link
                    to="/our-story"
                    onClick={() => setOpenMenu(null)}
                    className="mt-4 inline-flex items-center gap-2 rounded-[5px] bg-[#FAF5EC] px-4 py-2 text-[0.8rem] font-semibold text-[#6E1414] transition-colors hover:bg-[#D8B45A] hover:text-[#1E1B18]"
                  >
                    <span>Read Our Story</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Col 2 & Col 3: Pages + Journal Articles */}
              <div className="col-span-8 flex flex-col justify-between bg-[#FAF5EC]">
                <div className="grid grid-cols-12 flex-1 divide-x divide-[#1E1B18]/10">
                  <div className="col-span-5 p-5">
                    <p className="px-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#5A5147] mb-2.5">
                      Explore POKHAR
                    </p>
                    <ul className="space-y-1">
                      {STORY_LINKS.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeStoryHref === item.href;
                        return (
                          <li key={item.href}>
                            <Link
                              to={item.href}
                              onMouseEnter={() => setActiveStoryHref(item.href)}
                              onFocus={() => setActiveStoryHref(item.href)}
                              onClick={() => setOpenMenu(null)}
                              className={cn(
                                "flex items-start gap-2.5 rounded-[5px] px-2.5 py-2.5 transition-colors",
                                isActive
                                  ? "bg-[#E9DEC9] text-[#1E1B18]"
                                  : "text-[#1E1B18]/85 hover:bg-[#E9DEC9]/55"
                              )}
                            >
                              <Icon className="w-4 h-4 text-[#6E1414] mt-0.5 shrink-0" aria-hidden="true" />
                              <div>
                                <p className="text-[0.86rem] font-semibold leading-tight">
                                  {item.label}
                                </p>
                                <p className="mt-0.5 text-[0.74rem] text-[#5A5147] leading-snug">
                                  {item.desc}
                                </p>
                              </div>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="col-span-7 p-5">
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#5A5147] mb-2.5">
                      From the Journal
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {BLOG_POSTS.map((post) => (
                        <Link
                          key={post.slug}
                          to={`/blog/${post.slug}`}
                          onClick={() => setOpenMenu(null)}
                          className="group rounded-[5px] border border-[#1E1B18]/10 bg-[#F4ECE0]/55 p-3 transition-colors hover:border-[#6E1414]/35 hover:bg-[#E9DEC9]/65"
                        >
                          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#6E1414]">
                            {post.category}
                          </p>
                          <p className="mt-1 font-serif text-[0.9rem] font-bold leading-snug text-[#1E1B18] group-hover:text-[#6E1414]">
                            {post.title}
                          </p>
                          <p className="mt-1.5 text-[0.72rem] text-[#5A5147]">{post.readTime}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#1E1B18]/12 bg-[#F4ECE0]/70 px-5 py-3 flex items-center justify-between text-[0.76rem]">
                  <span className="text-[#5A5147]">Questions or retail inquiries?</span>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#6E1414] hover:underline"
                  >
                    <span>{CONTACT_EMAIL}</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Mobile Drawer (mirrors Rox mobile design in warm POKHAR theme) */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          ref={mobileDrawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="lg:hidden fixed inset-0 z-50 flex flex-col bg-[#FAF5EC] text-[#1E1B18]"
        >
          {/* Slim Top Announcement inside drawer */}
          <div className="bg-[#6E1414] text-[#F4ECE0] px-4 h-8 flex items-center justify-center text-[0.72rem] font-medium tracking-[0.06em] shrink-0">
            <span className="text-[#D8B45A] font-semibold">Mithila, Bihar</span>
            <span className="mx-2 opacity-45" aria-hidden="true">·</span>
            <span>Slow-Roasted in Olive Oil</span>
          </div>

          {/* Drawer Top Bar: Original Logo + Close */}
          <div className="flex items-center justify-between px-4 sm:px-6 h-[64px] border-b border-[#1E1B18]/12 shrink-0">
            <Link
              to="/"
              aria-label="POKHAR Home"
              onClick={() => setMobileMenuOpen(false)}
              className="origin-left scale-90 sm:scale-100"
            >
              <KoshiLogo />
            </Link>
            <button
              ref={mobileCloseRef}
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-[#6E1414]/25 bg-[#F4ECE0] text-[#1E1B18] hover:bg-[#E9DEC9] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Editorial Vertical Nav Links */}
          <nav
            aria-label="Mobile menu links"
            className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-8 py-6"
          >
            <div className="divide-y divide-[#1E1B18]/10">
              {/* Our Range Accordion */}
              <div className="py-2">
                <button
                  type="button"
                  aria-expanded={mobileExpanded === "range"}
                  onClick={() =>
                    setMobileExpanded((prev) => (prev === "range" ? null : "range"))
                  }
                  className="w-full flex items-center justify-between py-2.5 text-left font-serif text-[1.75rem] font-bold tracking-[-0.02em] text-[#1E1B18] cursor-pointer"
                >
                  <span>Our Range</span>
                  <ChevronDown
                    className={cn(
                      "w-5 h-5 text-[#6E1414] transition-transform duration-200",
                      mobileExpanded === "range" && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>
                {mobileExpanded === "range" && (
                  <div className="pb-3 pt-1 space-y-1.5">
                    {KOSHI_PRODUCTS.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => handleOpenProduct(product)}
                        className="w-full flex items-center justify-between rounded-[6px] border border-[#6E1414]/12 bg-[#F4ECE0]/80 px-3.5 py-2.5 text-left cursor-pointer"
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            style={{ backgroundColor: product.archColor }}
                            className="h-2.5 w-2.5 rounded-full shrink-0"
                          />
                          <span className="text-[0.95rem] font-semibold text-[#1E1B18]">
                            {product.shortName}
                          </span>
                        </span>
                        <span className="flex items-center gap-1.5 text-[0.76rem] font-medium text-[#5A5147] tabular-nums">
                          <span>{product.netWeight}</span>
                          <ChevronRight className="w-3.5 h-3.5 text-[#6E1414]" aria-hidden="true" />
                        </span>
                      </button>
                    ))}
                    <Link
                      to="/flavours"
                      onClick={() => setMobileMenuOpen(false)}
                      className="inline-flex items-center gap-1.5 px-1 pt-2 text-[0.84rem] font-semibold text-[#6E1414]"
                    >
                      <span>View All Flavours &amp; Nutrition</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>

              {/* Home */}
              <div className="py-2">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "block py-2.5 font-serif text-[1.75rem] font-bold tracking-[-0.02em]",
                    pathname === "/" ? "text-[#6E1414]" : "text-[#1E1B18]"
                  )}
                >
                  Home
                </Link>
              </div>

              {/* Our Story Accordion */}
              <div className="py-2">
                <button
                  type="button"
                  aria-expanded={mobileExpanded === "story"}
                  onClick={() =>
                    setMobileExpanded((prev) => (prev === "story" ? null : "story"))
                  }
                  className="w-full flex items-center justify-between py-2.5 text-left font-serif text-[1.75rem] font-bold tracking-[-0.02em] text-[#1E1B18] cursor-pointer"
                >
                  <span>Our Story</span>
                  <ChevronDown
                    className={cn(
                      "w-5 h-5 text-[#6E1414] transition-transform duration-200",
                      mobileExpanded === "story" && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>
                {mobileExpanded === "story" && (
                  <div className="pb-3 pt-1 space-y-1">
                    {STORY_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        to={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-between rounded-[6px] px-2.5 py-2.5 text-[0.96rem] font-medium text-[#1E1B18] hover:bg-[#E9DEC9]/70"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="w-4 h-4 text-[#6E1414]" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="py-2">
                <Link
                  to="/process"
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "block py-2.5 font-serif text-[1.75rem] font-bold tracking-[-0.02em]",
                    isProcessRoute ? "text-[#6E1414]" : "text-[#1E1B18]"
                  )}
                >
                  Process
                </Link>
              </div>

              <div className="py-2">
                <Link
                  to="/blog"
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "block py-2.5 font-serif text-[1.75rem] font-bold tracking-[-0.02em]",
                    isBlogRoute ? "text-[#6E1414]" : "text-[#1E1B18]"
                  )}
                >
                  Blog
                </Link>
              </div>

              <div className="py-2">
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "block py-2.5 font-serif text-[1.75rem] font-bold tracking-[-0.02em]",
                    isContactRoute ? "text-[#6E1414]" : "text-[#1E1B18]"
                  )}
                >
                  Contact
                </Link>
              </div>
            </div>
          </nav>

          {/* Pinned Bottom Action Bar */}
          <div className="shrink-0 border-t border-[#1E1B18]/12 bg-[#F4ECE0] px-5 sm:px-8 py-4 space-y-2.5">
            <button
              type="button"
              onClick={handleOpenStockists}
              className="w-full inline-flex items-center justify-center gap-2 rounded-[6px] bg-[#6E1414] px-5 py-3.5 text-[0.94rem] font-semibold text-[#F4ECE0] hover:bg-[#831A1A] transition-colors cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-[#D8B45A]" strokeWidth={2} />
              <span>Find POKHAR Near You</span>
            </button>
            <p className="text-center text-[0.76rem] text-[#5A5147]">
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#6E1414] underline underline-offset-4">
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
