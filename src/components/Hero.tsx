"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowUpRight, Download } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import HeroCanvas from "./HeroCanvas";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
      });
      gsap.from(".hero-underline", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.85,
        delay: 0.45,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#040917] pt-24 pb-8 sm:pt-28 lg:py-0"
    >
      {/* Desktop Full-Bleed UHD Studio Workspace Background */}
      <div className="pointer-events-none absolute inset-0 hidden bg-[#040917] lg:block">
        <Image
          src="/images/hero-workspace.webp"
          alt="Developer workstation with coding laptop, desk lamp, stacked books, headphones, and glowing moon lamp"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-right"
        />
        {/* Seamless edge melts into the unified #040917 studio gradient */}
        <div
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#040917] via-[#040917]/55 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#040917]/50 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Subtle Ambient WebGL Studio Dust Motes on Desktop */}
      <HeroCanvas />

      {/* Mobile Subtle Ambient Background Glow matching picture */}
      <div
        className="pointer-events-none absolute -top-24 left-[-10%] h-[320px] w-[320px] rounded-full bg-[#2937DD]/15 blur-[120px] lg:hidden"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-16 right-[-10%] h-[280px] w-[280px] rounded-full bg-[#7C3AED]/15 blur-[120px] lg:hidden"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-[490px]">
          <div className="hero-stagger mb-5 inline-flex items-center gap-2 rounded-full border border-[#7698FF]/20 bg-[#050C1F]/80 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#CBD5E1] backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#4C8DFF] shadow-[0_0_10px_#4C8DFF]" />
            Available for Software Engineering &amp; AI Roles
          </div>

          <div className="hero-stagger relative inline-block">
            <h1 className="text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {PORTFOLIO_DATA.personal.name}
            </h1>
            <svg
              viewBox="0 0 260 16"
              fill="none"
              aria-hidden="true"
              className="hero-underline pointer-events-none ml-auto mt-0.5 h-3 w-44 sm:w-60"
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

          <div className="hero-stagger mt-3 space-y-2">
            <p className="bg-gradient-to-r from-[#60A5FA] via-[#89AFFF] to-[#9270FF] bg-clip-text text-lg font-semibold tracking-tight text-transparent sm:text-2xl">
              {PORTFOLIO_DATA.personal.primaryRole}
            </p>
            <p className="font-mono text-[11px] tracking-wider text-[#CBD5E1]/90 uppercase sm:text-sm">
              {PORTFOLIO_DATA.personal.secondaryRole}
            </p>
          </div>

          <p className="hero-stagger mt-5 max-w-[440px] text-base leading-relaxed text-[#CBD5E1]/90 sm:text-lg">
            &ldquo;{PORTFOLIO_DATA.personal.tagline}&rdquo;
          </p>

          {/* Primary CTAs */}
          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#4C8DFF] px-5 py-3 text-sm font-semibold text-[#040917] shadow-[0_8px_30px_rgba(76,141,255,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#669eff] hover:shadow-[0_12px_36px_rgba(76,141,255,0.5)] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-6"
            >
              <span>Explore My Projects</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={PORTFOLIO_DATA.personal.resumePath}
              download="Madhan_Kumar_S_Resume.pdf"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#7698FF]/20 bg-[#050C1F]/80 px-5 py-3 text-sm font-semibold text-[#F5F7FA] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4C8DFF]/50 hover:bg-[#091430] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF] sm:px-6"
            >
              <Download className="h-4 w-4 text-[#4C8DFF]" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        {/* Mobile & Tablet Seamless Desk Showcase (tightly focused on the glowing desk, melted smoothly into #040917) */}
        <div className="hero-stagger relative -mx-4 mt-8 overflow-hidden sm:-mx-6 lg:hidden">
          <div className="relative aspect-[16/10] w-full">
            <Image
              src="/images/hero-workspace.webp"
              alt="Developer workstation with coding laptop, desk lamp, stacked books, headphones, and glowing moon lamp"
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-cover object-[76%_center]"
            />
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#040917] to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#040917] to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#040917] to-transparent"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
