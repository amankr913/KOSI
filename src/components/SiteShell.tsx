import React, { createContext, useContext, useState } from "react";
import { FlavourProduct } from "@/data/products";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ProductModal } from "./ProductModal";
import { FindNearYouModal } from "./FindNearYouModal";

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

  return (
    <SiteShellContext.Provider
      value={{
        openProduct: setSelectedProduct,
        openFindNearYou: () => setFindNearYouOpen(true),
      }}
    >
      <div className="min-h-screen w-full flex flex-col overflow-x-clip bg-[#F4ECE0] text-[#1E1B18]">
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
