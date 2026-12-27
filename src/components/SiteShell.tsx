import React, { createContext, useContext, useEffect, useState } from "react";
import { FlavourProduct } from "@/data/products";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ProductModal } from "./ProductModal";
import { FindNearYouModal } from "./FindNearYouModal";

const DESKTOP_LAYOUT_WIDTH = 1280;

interface SiteShellContextValue {
  openProduct: (product: FlavourProduct) => void;
  openFindNearYou: () => void;
}

const SiteShellContext = createContext<SiteShellContextValue>({
  openProduct: () => {},
  openFindNearYou: () => {},
});

export function useSiteShell() {
  return useContext(SiteShellContext);
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [selectedProduct, setSelectedProduct] = useState<FlavourProduct | null>(null);
  const [findNearYouOpen, setFindNearYouOpen] = useState(false);

  // Lock narrow browsers / preview panes to the exact 1280px desktop layout scaled cleanly to fit.
  // On real phones with <meta name="viewport" content="width=1280">, window.innerWidth is already 1280 (no double-scaling).
  useEffect(() => {
    const html = document.documentElement;

    const applyScale = () => {
      const actualWidth = window.innerWidth;

      if (actualWidth > 0 && actualWidth < DESKTOP_LAYOUT_WIDTH) {
        const scale = actualWidth / DESKTOP_LAYOUT_WIDTH;
        html.style.zoom = String(scale);
        html.style.setProperty("--shell-min-h", `${Math.ceil(window.innerHeight / scale)}px`);
      } else {
        html.style.zoom = "";
        html.style.removeProperty("--shell-min-h");
      }
    };

    applyScale();
    window.addEventListener("resize", applyScale);
    window.addEventListener("orientationchange", applyScale);
    return () => {
      window.removeEventListener("resize", applyScale);
      window.removeEventListener("orientationchange", applyScale);
      html.style.zoom = "";
      html.style.removeProperty("--shell-min-h");
    };
  }, []);

  return (
    <SiteShellContext.Provider
      value={{
        openProduct: setSelectedProduct,
        openFindNearYou: () => setFindNearYouOpen(true),
      }}
    >
      <div
        style={{ minHeight: "var(--shell-min-h, 100vh)" }}
        className="w-full min-w-[1280px] flex flex-col overflow-x-clip bg-[#F4ECE0] text-[#1E1B18]"
      >
        <Navbar
          onOpenFindNearYou={() => setFindNearYouOpen(true)}
          onSelectProduct={setSelectedProduct}
        />

        <main className="flex-1 flex flex-col">{children}</main>

        <Footer onOpenFindNearYou={() => setFindNearYouOpen(true)} />

        <ProductModal
          key={selectedProduct?.id ?? "none"}
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onFindNearYou={() => setFindNearYouOpen(true)}
        />

        <FindNearYouModal
          open={findNearYouOpen}
          onClose={() => setFindNearYouOpen(false)}
        />
      </div>
    </SiteShellContext.Provider>
  );
}
