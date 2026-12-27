"use client";

import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { scrollToSection } from "@/lib/scroll";
import { BrandMark } from "./BrandIcons";
import ResumeModal from "./ResumeModal";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const sectionIds = PORTFOLIO_DATA.navigation.map((item) => item.id);

    const updateOnScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 40) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }

      const offset = 140;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    updateOnScroll();
    window.addEventListener("scroll", updateOnScroll, { passive: true });
    window.addEventListener("resize", updateOnScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateOnScroll);
      window.removeEventListener("resize", updateOnScroll);
    };
  }, []);

  useEffect(() => {
    if (window.location.hash === "#home") {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const handleSectionClick = (
    e: MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollToSection(sectionId);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection("main-content");
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#4C8DFF] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#040917]"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary Navigation"
        className={`relative z-10 mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-3.5 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? "glass-nav"
            : "border border-[#7698FF]/12 bg-[#040917]/50 backdrop-blur-md"
        }`}
      >
        {/* Brand Monogram */}
        <a
          href="#home"
          onClick={(e) => handleSectionClick(e, "home")}
          className="group flex min-w-0 items-center gap-2 rounded-lg sm:gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF]"
        >
          <BrandMark className="h-8 w-8 shrink-0 transition-transform duration-200 group-hover:scale-[1.03]" />
          <span className="hidden text-[13px] font-semibold tracking-tight whitespace-nowrap text-[#F5F7FA] min-[360px]:inline sm:text-sm">
            Madhan Kumar S
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {PORTFOLIO_DATA.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => handleSectionClick(e, item.id)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-medium tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF] ${
                    isActive
                      ? "text-[#F5F7FA]"
                      : "text-[#9CA8B8] hover:text-[#F5F7FA]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-xl border border-white/10 bg-white/[0.07]"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setResumeOpen(true);
            }}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#4C8DFF] px-3 py-2 text-xs font-semibold text-[#040917] shadow-[0_0_24px_rgba(76,141,255,0.28)] transition-all hover:bg-[#669eff] hover:shadow-[0_0_28px_rgba(76,141,255,0.45)] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:gap-2 sm:px-4"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#F5F7FA] transition-colors hover:bg-white/[0.09] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer & Tap-Outside Backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 z-0 bg-[#040917]/55 backdrop-blur-[2px] lg:hidden"
            />
            <motion.div
              key="mobile-navigation-menu"
              id="mobile-navigation-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="glass-nav relative z-10 mx-auto mt-2 max-w-6xl rounded-2xl p-3 lg:hidden"
            >
              <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                {PORTFOLIO_DATA.navigation.map((item, index, list) => {
                  const isActive = activeSection === item.id;
                  const spanClass =
                    index === list.length - 1
                      ? `${list.length % 2 === 1 ? "col-span-2" : ""} ${
                          list.length % 3 === 1
                            ? "sm:col-span-3"
                            : "sm:col-span-1"
                        }`.trim()
                      : undefined;
                  return (
                    <li key={item.id} className={spanClass}>
                      <a
                        href={item.href}
                        onClick={(e) => handleSectionClick(e, item.id)}
                        className={`flex min-h-[44px] items-center justify-center rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                          isActive
                            ? "border border-[#4C8DFF]/30 bg-[#4C8DFF]/15 text-[#F5F7FA]"
                            : "text-[#9CA8B8] hover:bg-white/[0.05] hover:text-[#F5F7FA]"
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
