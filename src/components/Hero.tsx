"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon, LeetcodeIcon, LinkedinIcon } from "./BrandIcons";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { scrollToSection } from "@/lib/scroll";

export default function Hero() {
  const { linkedin, github, leetcode } = PORTFOLIO_DATA.socials;
  const [isReady, setIsReady] = useState(false);
  const desktopImgRef = useRef<HTMLImageElement | null>(null);
  const mobileImgRef = useRef<HTMLImageElement | null>(null);
  const revealedRef = useRef(false);

  const revealTogether = useCallback((img?: HTMLImageElement | null) => {
    if (revealedRef.current) return;
    revealedRef.current = true;

    const finish = () => setIsReady(true);
    if (img && typeof img.decode === "function") {
      img.decode().catch(() => {}).finally(finish);
    } else {
      finish();
    }
  }, []);

  useEffect(() => {
    // Respect reduced motion immediately
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const raf = requestAnimationFrame(() => revealTogether());
      return () => cancelAnimationFrame(raf);
    }

    // If image was already loaded from cache before hydration
    const raf = requestAnimationFrame(() => {
      const desktopLoaded = desktopImgRef.current?.complete && desktopImgRef.current.naturalWidth > 0;
      const mobileLoaded = mobileImgRef.current?.complete && mobileImgRef.current.naturalWidth > 0;
      if (desktopLoaded) {
        revealTogether(desktopImgRef.current);
      } else if (mobileLoaded) {
        revealTogether(mobileImgRef.current);
      }
    });

    // Safety fallback so slow networks never stall hero text
    const fallbackTimer = setTimeout(() => revealTogether(), 2200);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fallbackTimer);
    };
  }, [revealTogether]);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#040917] pt-16 pb-12 lg:py-0"
    >
      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-[1536px] flex-col justify-center lg:min-h-0 lg:h-[clamp(640px,100vh,860px)] lg:flex-row lg:items-center">
        {/* Desktop Studio Workspace Background (bounded stage scales cleanly with browser zoom) */}
        <div
          className={`pointer-events-none absolute inset-0 hidden bg-[#040917] transition-opacity duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 lg:block ${
            isReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            ref={desktopImgRef}
            src="/images/hero-workspace.webp"
            alt="Developer workstation with coding laptop, desk lamp, stacked books, headphones, and glowing moon lamp"
            fill
            priority
            unoptimized
            decoding="async"
            sizes="(max-width: 1536px) 100vw, 1536px"
            onLoad={(e) => revealTogether(e.currentTarget)}
            className="object-cover object-right"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#040917] via-[#040917]/55 to-transparent"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#040917]/50 to-transparent"
            aria-hidden="true"
          />
          <div
            className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#040917] to-transparent"
            aria-hidden="true"
          />
          <div
            className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#040917] to-transparent"
            aria-hidden="true"
          />
        </div>

      {/* Mobile & Tablet Seamless Top Studio Showcase */}
      <div
        className={`relative h-[245px] w-full overflow-hidden transition-opacity duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 min-[375px]:h-[270px] sm:h-[340px] lg:hidden ${
          isReady ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="absolute inset-y-0 right-0 w-[172%] max-w-none sm:w-[134%]">
          <Image
            ref={mobileImgRef}
            src="/images/hero-workspace.webp"
            alt="Developer workstation with coding laptop, desk lamp, stacked books, headphones, and glowing moon lamp"
            fill
            priority
            unoptimized
            decoding="async"
            sizes="175vw"
            onLoad={(e) => revealTogether(e.currentTarget)}
            className="object-cover object-[center_52%]"
          />
        </div>
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#040917]/80 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#040917] via-[#040917]/65 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#040917]/85 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Synchronized Hero Typography & CTAs (appears together with the picture) */}
      <div
        className={`relative z-10 mt-2 mx-auto w-full max-w-6xl px-4 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 sm:mt-3 sm:px-6 lg:mt-0 ${
          isReady ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
        }`}
      >
        <div className="max-w-[490px]">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#7698FF]/20 bg-[#050C1F]/85 px-3 py-1.5 text-[11px] font-medium tracking-wide text-[#CBD5E1] backdrop-blur-md sm:mb-5 sm:px-3.5 sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-[#4C8DFF] shadow-[0_0_10px_#4C8DFF]" />
            Available for Software Engineering &amp; AI Roles
          </div>

          <div className="relative inline-block">
            <h1 className="text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {PORTFOLIO_DATA.personal.name}
            </h1>
            <svg
              viewBox="0 0 260 16"
              fill="none"
              aria-hidden="true"
              className={`pointer-events-none ml-auto mt-0.5 h-3 w-40 origin-left transition-transform duration-700 delay-150 ease-out motion-reduce:transition-none motion-reduce:scale-x-100 sm:w-60 ${
                isReady ? "scale-x-100" : "scale-x-0"
              }`}
            >
              <path
                d="M4 11.5C74 4.5 178 3.2 256 7.5"
                stroke="url(#hero-blue-stroke)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient
                  id="hero-blue-stroke"
                  x1="4"
                  y1="11"
                  x2="256"
                  y2="7"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#4C8DFF" stopOpacity="0.2" />
                  <stop offset="0.35" stopColor="#4C8DFF" />
                  <stop offset="1" stopColor="#60A5FA" stopOpacity="0.7" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="mt-2.5 space-y-1.5 sm:mt-3 sm:space-y-2">
            <p className="bg-gradient-to-r from-[#60A5FA] via-[#89AFFF] to-[#9270FF] bg-clip-text text-lg font-semibold tracking-tight text-transparent sm:text-2xl">
              {PORTFOLIO_DATA.personal.primaryRole}
            </p>
            <p className="font-mono text-[11px] tracking-wider text-[#CBD5E1]/90 uppercase sm:text-sm">
              {PORTFOLIO_DATA.personal.secondaryRole}
            </p>
          </div>

          <p className="mt-4 max-w-[440px] text-sm leading-relaxed text-[#CBD5E1]/90 sm:mt-5 sm:text-lg">
            &ldquo;{PORTFOLIO_DATA.personal.tagline}&rdquo;
          </p>

          {/* Primary CTAs */}
          <div className="mt-6 flex flex-col gap-3 sm:mt-8">
            <div>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("projects");
                }}
                className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#4C8DFF] px-5 py-3 text-sm font-semibold text-[#040917] shadow-[0_8px_30px_rgba(76,141,255,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#669eff] hover:shadow-[0_12px_36px_rgba(76,141,255,0.5)] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:min-h-[48px] sm:w-auto sm:px-6"
              >
                <span>Explore My Projects</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:inline-flex sm:flex-wrap sm:items-center sm:gap-2.5">
              {linkedin.url && (
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#7698FF]/20 bg-[#050C1F]/80 px-2.5 py-2.5 text-xs font-semibold text-[#F5F7FA] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4C8DFF]/50 hover:bg-[#091430] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF] sm:gap-2 sm:px-4 sm:text-[13px]"
                >
                  <LinkedinIcon className="h-3.5 w-3.5 shrink-0 text-[#4C8DFF] sm:h-4 sm:w-4" />
                  <span>LinkedIn</span>
                </a>
              )}

              {github.url && (
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#7698FF]/20 bg-[#050C1F]/80 px-2.5 py-2.5 text-xs font-semibold text-[#F5F7FA] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9270FF]/50 hover:bg-[#091430] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF] sm:gap-2 sm:px-4 sm:text-[13px]"
                >
                  <GithubIcon className="h-3.5 w-3.5 shrink-0 text-[#9270FF] sm:h-4 sm:w-4" />
                  <span>GitHub</span>
                </a>
              )}

              {leetcode.url && (
                <a
                  href={leetcode.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#7698FF]/20 bg-[#050C1F]/80 px-2.5 py-2.5 text-xs font-semibold text-[#F5F7FA] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4C8DFF]/50 hover:bg-[#091430] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF] sm:gap-2 sm:px-4 sm:text-[13px]"
                >
                  <LeetcodeIcon className="h-3.5 w-3.5 shrink-0 text-[#4C8DFF] sm:h-4 sm:w-4" />
                  <span>LeetCode</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
