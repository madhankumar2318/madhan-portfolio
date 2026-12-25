"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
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
      className="relative flex min-h-screen items-center overflow-hidden bg-[#080B12] pt-24 pb-16 sm:pt-28 lg:pb-12"
    >
      {/* Subtle architectural grid & ambient gradients */}
      <div
        className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-50"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 left-[-10%] h-[420px] w-[420px] rounded-full bg-[#4C8DFF]/12 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-[-8%] h-[380px] w-[380px] rounded-full bg-[#9270FF]/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8">
        {/* Left: Introduction */}
        <div className="lg:col-span-6">
          <div className="hero-stagger mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#101827]/70 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#9CA8B8] backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#4C8DFF] shadow-[0_0_10px_#4C8DFF]" />
            Available for Software Engineering &amp; AI Roles
          </div>

          <h1 className="hero-stagger text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            {PORTFOLIO_DATA.personal.name}
          </h1>

          <div className="hero-stagger mt-4 space-y-2">
            <div className="inline-block">
              <p className="bg-gradient-to-r from-[#4C8DFF] via-[#89AFFF] to-[#9270FF] bg-clip-text text-lg font-semibold tracking-tight text-transparent sm:text-2xl">
                {PORTFOLIO_DATA.personal.primaryRole}
              </p>
              <span
                className="hero-underline mt-1 block h-[2px] w-full rounded-full bg-gradient-to-r from-[#4C8DFF] via-[#9270FF] to-transparent"
                aria-hidden="true"
              />
            </div>
            <p className="font-mono text-[11px] tracking-wider text-[#9CA8B8] uppercase sm:text-sm">
              {PORTFOLIO_DATA.personal.secondaryRole}
            </p>
          </div>

          <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-[#9CA8B8] sm:text-lg">
            &ldquo;{PORTFOLIO_DATA.personal.tagline}&rdquo;
          </p>

          {/* Primary CTAs */}
          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#4C8DFF] px-5 py-3 text-sm font-semibold text-[#080B12] shadow-[0_8px_30px_rgba(76,141,255,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#669eff] hover:shadow-[0_12px_36px_rgba(76,141,255,0.45)] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-6"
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
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/12 bg-[#101827]/70 px-5 py-3 text-sm font-semibold text-[#F5F7FA] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4C8DFF]/45 hover:bg-[#101827] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF] sm:px-6"
            >
              <Download className="h-4 w-4 text-[#4C8DFF]" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        {/* Right: Interactive 3D Sculpture */}
        <div className="relative h-[270px] w-full sm:h-[380px] lg:col-span-6 lg:h-[520px]">
          <HeroCanvas />
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[11px] font-medium tracking-widest text-[#9CA8B8]/80 uppercase transition-colors hover:text-[#F5F7FA] sm:flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#4C8DFF]" />
      </a>
    </section>
  );
}
