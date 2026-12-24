"use client";

import React from "react";
import { FlavourProduct } from "@/data/products";
import NavigationMenu4 from "@/components/ui/navigation-menu-4";

interface NavbarProps {
  onOpenFindNearYou: () => void;
  onSelectProduct?: (product: FlavourProduct) => void;
}

export function Navbar({ onOpenFindNearYou, onSelectProduct }: NavbarProps) {
  return (
    <NavigationMenu4
      onOpenFindNearYou={onOpenFindNearYou}
      onSelectProduct={onSelectProduct}
    />
  );
}
