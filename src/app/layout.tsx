import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "POKHAR — Makhana from Bihar | Roasted Fox Nuts",
  description:
    "Tradition, nutrition and crunch in every bite. Slow-roasted Mithila makhana from Bihar in four flavours: Classic Salted, Peri Peri, Tangy Cheese, and Unflavoured.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${plusJakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#F4ECE0] text-[#1E1B18] font-sans selection:bg-[#6E1414] selection:text-[#F4ECE0]">
        {children}
      </body>
    </html>
  );
}
