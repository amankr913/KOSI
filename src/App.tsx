import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { SiteShell } from "@/components/SiteShell";
import { HomePage } from "@/pages/HomePage";
import { FlavoursPage } from "@/pages/FlavoursPage";
import { OurStoryPage } from "@/pages/OurStoryPage";
import { ProcessPage } from "@/pages/ProcessPage";
import { ContactPage } from "@/pages/ContactPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <SiteShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/flavours" element={<FlavoursPage />} />
          <Route path="/our-story" element={<OurStoryPage />} />
          <Route path="/process" element={<ProcessPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </SiteShell>
    </>
  );
}
