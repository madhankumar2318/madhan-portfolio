"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LeetcodeIcon, LinkedinIcon } from "./BrandIcons";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { scrollToSection } from "@/lib/scroll";
import SectionDivider from "./SectionDivider";

const emptySubscribe = () => () => {};

export default function Footer() {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );
  const { linkedin, github, leetcode } = PORTFOLIO_DATA.socials;

  const scrollToTop = () => {
    scrollToSection("home");
  };

  return (
    <footer className="relative overflow-hidden bg-[#040917] py-10">
      <SectionDivider accent="blue" />
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 0%, rgba(76, 141, 255, 0.06) 0%, rgba(139, 92, 246, 0.03) 45%, transparent 78%)",
        }}
      />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="text-base font-semibold text-[#F5F7FA]">
            {PORTFOLIO_DATA.personal.displayName}
          </p>
          <p className="mt-1 text-xs text-[#9CA8B8]">
            {PORTFOLIO_DATA.personal.primaryRole} |{" "}
            {PORTFOLIO_DATA.personal.secondaryRole}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${PORTFOLIO_DATA.personal.email}`}
            aria-label="Email Madhan Kumar S"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#061026]/80 text-[#9CA8B8] transition-all hover:-translate-y-0.5 hover:border-[#4C8DFF]/40 hover:text-[#F5F7FA] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>

          {linkedin.url && (
            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#061026]/80 text-[#9CA8B8] transition-all hover:-translate-y-0.5 hover:border-[#4C8DFF]/40 hover:text-[#F5F7FA] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF]"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          )}

          {github.url && (
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#061026]/80 text-[#9CA8B8] transition-all hover:-translate-y-0.5 hover:border-[#9270FF]/40 hover:text-[#F5F7FA] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF]"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
          )}

          {leetcode.url && (
            <a
              href={leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#061026]/80 text-[#9CA8B8] transition-all hover:-translate-y-0.5 hover:border-[#4C8DFF]/40 hover:text-[#F5F7FA] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF]"
            >
              <LeetcodeIcon className="h-4 w-4" />
            </a>
          )}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-[#061026]/80 px-3.5 text-xs font-medium text-[#9CA8B8] transition-all hover:-translate-y-0.5 hover:border-[#4C8DFF]/40 hover:text-[#F5F7FA] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Top</span>
          </button>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-8 max-w-6xl border-t border-white/[0.05] px-4 pt-6 text-xs text-[#9CA8B8]/80 sm:px-6">
        <p>© {currentYear} Madhan Kumar S. All rights reserved.</p>
      </div>
    </footer>
  );
}
