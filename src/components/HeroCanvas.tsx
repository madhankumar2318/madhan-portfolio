"use client";

import React, { Component, useMemo, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

const HeroScene3D = dynamic(() => import("./HeroScene3D"), {
  ssr: false,
  loading: () => <HeroFallbackVisual />,
});

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function HeroFallbackVisual() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      aria-hidden="true"
    >
      <div className="relative flex h-64 w-72 flex-col items-center justify-center sm:h-80 sm:w-80">
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#4C8DFF]/20 via-[#9270FF]/15 to-transparent blur-2xl" />
        <div className="relative flex items-end gap-3">
          {/* Minimalist Laptop Outline */}
          <div className="flex flex-col items-center">
            <div className="h-28 w-40 rounded-t-xl border border-[#4C8DFF]/40 bg-[#080B12]/90 p-3 shadow-[0_0_30px_rgba(76,141,255,0.2)]">
              <div className="space-y-1.5">
                <div className="h-1.5 w-16 rounded bg-[#9270FF]/70" />
                <div className="h-1.5 w-28 rounded bg-[#4C8DFF]/70" />
                <div className="h-1.5 w-24 rounded bg-white/25" />
                <div className="h-1.5 w-20 rounded bg-[#4C8DFF]/50" />
              </div>
            </div>
            <div className="h-2.5 w-44 rounded-b-lg border border-t-0 border-white/20 bg-[#1f2937]" />
          </div>
          {/* Minimalist Book Stack Outline */}
          <div className="flex flex-col gap-1">
            <div className="h-3.5 w-16 rounded-sm border border-[#4C8DFF]/40 bg-[#111927]" />
            <div className="h-3.5 w-18 rounded-sm border border-[#9270FF]/40 bg-[#1b1f36]" />
            <div className="h-4 w-20 rounded-sm border border-[#4C8DFF]/40 bg-[#131c31]" />
          </div>
        </div>
      </div>
    </div>
  );
}

const emptySubscribe = () => () => {};

function subscribeResize(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function subscribeReducedMotion(callback: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

export default function HeroCanvas() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isMobile = useSyncExternalStore(
    subscribeResize,
    () => window.innerWidth < 768,
    () => false
  );

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  const webglSupported = useMemo(() => {
    if (!mounted) return true;
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      return Boolean(gl);
    } catch {
      return false;
    }
  }, [mounted]);

  if (!mounted || !webglSupported) {
    return <HeroFallbackVisual />;
  }

  return (
    <div className="relative h-full w-full">
      {/* Ambient cinematic glow behind the 3D sculpture */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <div className="h-72 w-72 rounded-full bg-radial from-[#4C8DFF]/18 via-[#9270FF]/10 to-transparent blur-3xl sm:h-96 sm:w-96" />
      </div>

      <WebGLErrorBoundary fallback={<HeroFallbackVisual />}>
        <HeroScene3D isMobile={isMobile} reducedMotion={reducedMotion} />
      </WebGLErrorBoundary>
    </div>
  );
}
