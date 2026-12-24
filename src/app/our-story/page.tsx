"use client";

import React from "react";
import { SiteShell, useSiteShell } from "@/components/SiteShell";
import { OurOriginSection } from "@/components/OurOriginSection";
import { CraftIngredientSection } from "@/components/CraftIngredientSection";
import { CtaBannerSection } from "@/components/CtaBannerSection";

function OurStoryPageContent() {
  const { openFindNearYou } = useSiteShell();

  return (
    <div className="pt-[72px]">
      <OurOriginSection />
      <CraftIngredientSection />
      <CtaBannerSection onOpenFindNearYou={openFindNearYou} />
    </div>
  );
}

export default function OurStoryPage() {
  return (
    <SiteShell>
      <OurStoryPageContent />
    </SiteShell>
  );
}
