"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpenIcon, InfoIcon, LeafIcon, MapPin } from "lucide-react";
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
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface NavigationMenu4Props {
  onOpenFindNearYou?: () => void;
  onSelectProduct?: (product: FlavourProduct) => void;
}

const STORY_ITEMS = [
  { href: "/our-story", label: "The Goodness of Bihar", icon: "LeafIcon" as const },
  { href: "/process", label: "From Farm to Pack", icon: "BookOpenIcon" as const },
  { href: "/contact", label: "Contact Us", icon: "InfoIcon" as const },
];

export default function NavigationMenu4({
  onOpenFindNearYou,
  onSelectProduct,
}: NavigationMenu4Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-40 transition-all duration-300 px-4 md:px-8",
        scrolled
          ? "bg-[#F4ECE0]/95 backdrop-blur-md border-b border-[#1E1B18]/12"
          : "bg-[#F4ECE0]/80 backdrop-blur-sm md:bg-transparent md:backdrop-blur-none border-b border-transparent"
      )}
    >
      <div className="mx-auto max-w-[1320px] flex h-[68px] sm:h-[72px] items-center justify-between gap-3">
        {/* Left: Mobile Menu + Logo */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <Popover open={mobileOpen} onOpenChange={setMobileOpen}>
            <PopoverTrigger asChild>
              <Button
                className="group size-10 md:hidden rounded-full text-[#1E1B18]"
                variant="ghost"
                size="icon"
                aria-label="Toggle navigation menu"
              >
                <svg
                  className="pointer-events-none"
                  width={18}
                  height={18}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 12L20 12"
                    className="origin-center -translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-x-0 group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[315deg]"
                  />
                  <path
                    d="M4 12H20"
                    className="origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.8)] group-aria-expanded:rotate-45"
                  />
                  <path
                    d="M4 12H20"
                    className="origin-center translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[135deg]"
                  />
                </svg>
              </Button>
            </PopoverTrigger>
            <PopoverContent
              align="start"
              className="w-[calc(100vw-2rem)] max-w-xs p-3 md:hidden bg-[#FAF5EC] border-[#1E1B18]/15"
            >
              <nav aria-label="Mobile" className="flex flex-col gap-1">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2.5 text-sm font-medium hover:bg-[#E9DEC9]",
                    pathname === "/" ? "text-[#6E1414] bg-[#E9DEC9]/60" : "text-[#1E1B18]"
                  )}
                >
                  Home
                </Link>
                <Link
                  href="/flavours"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2.5 text-sm font-medium hover:bg-[#E9DEC9]",
                    pathname === "/flavours" ? "text-[#6E1414] bg-[#E9DEC9]/60" : "text-[#1E1B18]"
                  )}
                >
                  Our Range
                </Link>
                <Link
                  href="/our-story"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2.5 text-sm font-medium hover:bg-[#E9DEC9]",
                    pathname === "/our-story" ? "text-[#6E1414] bg-[#E9DEC9]/60" : "text-[#1E1B18]"
                  )}
                >
                  Our Story
                </Link>
                <Link
                  href="/process"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2.5 text-sm font-medium hover:bg-[#E9DEC9]",
                    pathname === "/process" ? "text-[#6E1414] bg-[#E9DEC9]/60" : "text-[#1E1B18]"
                  )}
                >
                  Process
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2.5 text-sm font-medium hover:bg-[#E9DEC9]",
                    pathname === "/contact" ? "text-[#6E1414] bg-[#E9DEC9]/60" : "text-[#1E1B18]"
                  )}
                >
                  Contact
                </Link>

                <div className="bg-[#1E1B18]/10 my-1.5 h-px w-full" />

                <div className="text-[#5A5147] px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em]">
                  Quick Inspect
                </div>
                <div className="grid grid-cols-2 gap-1">
                  {KOSHI_PRODUCTS.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        onSelectProduct?.(product);
                      }}
                      className="flex items-center gap-2 rounded-md px-2.5 py-2 text-left text-xs font-medium text-[#1E1B18] hover:bg-[#E9DEC9] cursor-pointer"
                    >
                      <span
                        className="size-2 rounded-full shrink-0"
                        style={{ backgroundColor: product.archColor }}
                      />
                      <span className="truncate">{product.shortName}</span>
                    </button>
                  ))}
                </div>

                <Button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenFindNearYou?.();
                  }}
                  className="mt-2 w-full rounded-full bg-[#6E1414] py-2.5 text-sm font-medium text-[#F4ECE0] hover:bg-[#831A1A]"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#D8B45A]" />
                  <span>Find Near You</span>
                </Button>
              </nav>
            </PopoverContent>
          </Popover>

          <Link href="/" aria-label="POKHAR Home" className="rounded-sm">
            <KoshiLogo />
          </Link>
        </div>

        {/* Centre: OriginUI NavigationMenu */}
        <div className="max-md:hidden">
          <NavigationMenu>
            <NavigationMenuList className="gap-1.5">
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href="/"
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
                  <ul className="grid w-[460px] gap-2 p-4 md:grid-cols-2 bg-[#FAF5EC]">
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
                    <li className="md:col-span-2 pt-2 border-t border-[#1E1B18]/10">
                      <NavigationMenuLink asChild>
                        <Link
                          href="/flavours"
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
                            href={item.href}
                            className="flex items-center gap-2.5 rounded-md p-2.5 text-sm font-medium text-[#1E1B18] no-underline outline-none transition-colors hover:bg-[#E9DEC9]"
                          >
                            {item.icon === "LeafIcon" && (
                              <LeafIcon size={16} className="text-[#6E1414]" aria-hidden="true" />
                            )}
                            {item.icon === "BookOpenIcon" && (
                              <BookOpenIcon size={16} className="text-[#6E1414]" aria-hidden="true" />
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
                    href="/process"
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
                    href="/contact"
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

        {/* Right: Find Near You CTA */}
        <div className="flex items-center">
          <Button
            type="button"
            onClick={onOpenFindNearYou}
            className="rounded-full bg-[#6E1414] px-3.5 py-2 sm:px-5 sm:py-2.5 h-auto text-xs sm:text-[0.85rem] font-medium text-[#F4ECE0] hover:bg-[#831A1A]"
          >
            <MapPin className="w-3.5 h-3.5 text-[#D8B45A]" strokeWidth={2} />
            <span>Find Near You</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
