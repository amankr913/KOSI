import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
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
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 -mb-[72px] inset-x-0 z-40 transition-all duration-300 px-8 bg-transparent">
      <div className="mx-auto max-w-[1320px] flex h-[72px] items-center justify-between gap-3">
        {/* Left: Logo */}
        <Link to="/" aria-label="POKHAR Home" className="inline-flex items-center rounded-sm">
          <KoshiLogo />
        </Link>

        {/* Centre: NavigationMenu (confined dark frosted glass pill) */}
        <div
          className={cn(
            "rounded-full px-3 py-1.5 transition-all duration-300",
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

        {/* Right: Find Near You CTA */}
        <div className="flex items-center">
          <Button
            type="button"
            onClick={onOpenFindNearYou}
            className="rounded-full bg-[#6E1414] px-5 py-2.5 h-auto text-[0.85rem] font-medium text-[#F4ECE0] hover:bg-[#831A1A] touch-manipulation"
          >
            <MapPin className="w-3.5 h-3.5 text-[#D8B45A]" strokeWidth={2} />
            <span>Find Near You</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
