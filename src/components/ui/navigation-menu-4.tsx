import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  BookOpenIcon,
  InfoIcon,
  LeafIcon,
  MapPin,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { KOSHI_PRODUCTS, FlavourProduct } from "@/data/products";
import { KoshiLogo } from "@/components/KoshiLogo";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

interface NavigationMenu4Props {
  onOpenFindNearYou?: () => void;
  onSelectProduct?: (product: FlavourProduct) => void;
}

const STORY_ITEMS = [
  { href: "/our-story", label: "The Goodness of Bihar", icon: "LeafIcon" as const },
  { href: "/process", label: "From Farm to Pack", icon: "BookOpenIcon" as const },
  { href: "/contact", label: "Contact Us", icon: "InfoIcon" as const },
];

const MOBILE_NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/flavours", label: "Our Range" },
  { href: "/our-story", label: "Our Story" },
  { href: "/process", label: "Process" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function NavigationMenu4({
  onOpenFindNearYou,
  onSelectProduct,
}: NavigationMenu4Props) {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 -mb-[64px] lg:-mb-[72px] inset-x-0 z-40 transition-all duration-300 px-4 sm:px-6 lg:px-8",
        scrolled || mobileMenuOpen
          ? "bg-[#F4ECE0]/92 backdrop-blur-md border-b border-[#6E1414]/12 shadow-[0_6px_22px_-16px_rgba(30,27,24,0.28)]"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-[1320px] flex h-[64px] lg:h-[72px] items-center justify-between gap-3">
        {/* Left: Logo */}
        <Link
          to="/"
          aria-label="POKHAR Home"
          className="inline-flex items-center rounded-sm shrink-0 origin-left scale-90 sm:scale-100"
        >
          <KoshiLogo />
        </Link>

        {/* Centre: Desktop NavigationMenu (confined dark frosted glass pill) */}
        <div
          className={cn(
            "hidden lg:block rounded-full px-3 py-1.5 transition-all duration-300",
            scrolled ? "navbar-glass-scrolled" : "navbar-glass"
          )}
        >
          <NavigationMenu>
            <NavigationMenuList className="gap-1.5">
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    to="/"
                    data-active={pathname === "/"}
                    className="nav-link-line inline-flex h-9 items-center px-3 py-1.5 text-[0.9rem] font-medium text-[#1E1B18] hover:text-[#6E1414] transition-colors"
                  >
                    Home
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger
                  className={cn(
                    "text-[0.9rem] font-medium hover:text-[#6E1414] hover:bg-[#E9DEC9]/70 data-[state=open]:bg-[#E9DEC9]/80",
                    pathname === "/flavours" ? "text-[#6E1414]" : "text-[#1E1B18]"
                  )}
                >
                  Our Range
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[460px] gap-2 p-4 grid-cols-2 bg-[#FAF5EC]">
                    {KOSHI_PRODUCTS.map((product) => (
                      <li key={product.id}>
                        <NavigationMenuLink asChild>
                          <button
                            type="button"
                            onClick={() => onSelectProduct?.(product)}
                            className="w-full text-left block select-none space-y-1.5 rounded-md p-3 leading-none outline-none transition-colors hover:bg-[#E9DEC9] cursor-pointer"
                          >
                            <div className="flex items-center gap-2 text-sm font-semibold text-[#1E1B18]">
                              <span
                                className="size-2.5 rounded-full shrink-0"
                                style={{ backgroundColor: product.archColor }}
                              />
                              <span>{product.shortName}</span>
                            </div>
                            <p className="line-clamp-2 text-xs leading-snug text-[#5A5147]">
                              {product.tagline}
                            </p>
                          </button>
                        </NavigationMenuLink>
                      </li>
                    ))}
                    <li className="col-span-2 pt-2 border-t border-[#1E1B18]/10">
                      <NavigationMenuLink asChild>
                        <Link
                          to="/flavours"
                          className="block rounded-md px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#6E1414] hover:bg-[#E9DEC9]"
                        >
                          View All Flavours →
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger
                  className={cn(
                    "text-[0.9rem] font-medium hover:text-[#6E1414] hover:bg-[#E9DEC9]/70 data-[state=open]:bg-[#E9DEC9]/80",
                    pathname === "/our-story" ? "text-[#6E1414]" : "text-[#1E1B18]"
                  )}
                >
                  Our Story
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[250px] gap-1 p-2.5 bg-[#FAF5EC]">
                    {STORY_ITEMS.map((item) => (
                      <li key={item.href}>
                        <NavigationMenuLink asChild>
                          <Link
                            to={item.href}
                            className="flex items-center gap-2.5 rounded-md p-2.5 text-sm font-medium text-[#1E1B18] no-underline outline-none transition-colors hover:bg-[#E9DEC9]"
                          >
                            {item.icon === "LeafIcon" && (
                              <LeafIcon size={16} className="text-[#6E1414]" aria-hidden="true" />
                            )}
                            {item.icon === "BookOpenIcon" && (
                              <BookOpenIcon
                                size={16}
                                className="text-[#6E1414]"
                                aria-hidden="true"
                              />
                            )}
                            {item.icon === "InfoIcon" && (
                              <InfoIcon size={16} className="text-[#6E1414]" aria-hidden="true" />
                            )}
                            <span>{item.label}</span>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    to="/process"
                    data-active={pathname === "/process"}
                    className="nav-link-line inline-flex h-9 items-center px-3 py-1.5 text-[0.9rem] font-medium text-[#1E1B18] hover:text-[#6E1414] transition-colors"
                  >
                    Process
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    to="/blog"
                    data-active={pathname.startsWith("/blog")}
                    className="nav-link-line inline-flex h-9 items-center px-3 py-1.5 text-[0.9rem] font-medium text-[#1E1B18] hover:text-[#6E1414] transition-colors"
                  >
                    Blog
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    to="/contact"
                    data-active={pathname === "/contact"}
                    className="nav-link-line inline-flex h-9 items-center px-3 py-1.5 text-[0.9rem] font-medium text-[#1E1B18] hover:text-[#6E1414] transition-colors"
                  >
                    Contact
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Right: Find Near You CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2">
          <Button
            type="button"
            onClick={onOpenFindNearYou}
            aria-label="Find POKHAR near you"
            className="rounded-full bg-[#6E1414] px-3 sm:px-5 py-2 sm:py-2.5 h-9 sm:h-auto text-[0.82rem] sm:text-[0.85rem] font-medium text-[#F4ECE0] hover:bg-[#831A1A] touch-manipulation"
          >
            <MapPin className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#D8B45A]" strokeWidth={2} />
            <span className="hidden sm:inline">Find Near You</span>
          </Button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#6E1414]/25 bg-[#FAF5EC]/90 text-[#1E1B18] hover:bg-[#E9DEC9] transition-colors cursor-pointer touch-manipulation"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden absolute inset-x-0 top-full max-h-[calc(100dvh-64px)] overflow-y-auto overscroll-contain border-b border-[#6E1414]/20 bg-[#FAF5EC] shadow-[0_18px_36px_-18px_rgba(30,27,24,0.3)] px-4 sm:px-6 py-5"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {MOBILE_NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-4 py-3 text-[0.98rem] font-semibold transition-colors",
                    isActive
                      ? "bg-[#6E1414] text-[#F4ECE0]"
                      : "text-[#1E1B18] hover:bg-[#E9DEC9]/75"
                  )}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Quick-inspect flavours */}
          <div className="mt-4 pt-4 border-t border-[#1E1B18]/12">
            <p className="px-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#6E1414] mb-2.5">
              Quick Inspect Flavours
            </p>
            <div className="grid grid-cols-2 gap-2">
              {KOSHI_PRODUCTS.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSelectProduct?.(product);
                  }}
                  className="flex items-center gap-2 rounded-xl border border-[#6E1414]/15 bg-[#F4ECE0] px-3 py-2.5 text-left text-xs font-semibold text-[#1E1B18] hover:bg-[#E9DEC9] transition-colors cursor-pointer touch-manipulation"
                >
                  <span
                    className="size-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: product.archColor }}
                  />
                  <span className="truncate">{product.shortName}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenFindNearYou?.();
            }}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#6E1414] px-5 py-3 text-sm font-semibold text-[#F4ECE0] hover:bg-[#831A1A] transition-colors cursor-pointer touch-manipulation"
          >
            <MapPin className="w-4 h-4 text-[#D8B45A]" strokeWidth={2} />
            <span>Find POKHAR Near You</span>
          </button>
        </div>
      )}
    </header>
  );
}
