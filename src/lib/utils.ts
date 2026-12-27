import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getWebpSrc(src: string): string {
  return src.replace(/\.(png|jpe?g)$/i, ".webp");
}

export function getWebpSrcSet(src: string): string {
  const base = src.replace(/\.(png|jpe?g|webp)$/i, "");
  return `${base}-320w.webp 320w, ${base}-640w.webp 640w, ${base}.webp 1200w`;
}
