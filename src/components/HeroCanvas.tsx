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
      <div className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#4C8DFF]/20 via-[#9270FF]/15 to-transparent blur-2xl" />
        <div className="absolute inset-4 rounded-full border border-[#4C8DFF]/30 bg-[#101827]/40 backdrop-blur-md" />
        <div className="absolute inset-10 rotate-45 rounded-3xl border border-[#9270FF]/35 bg-gradient-to-br from-white/10 to-transparent shadow-2xl" />
        <div className="h-24 w-24 rounded-2xl border border-white/20 bg-gradient-to-br from-[#4C8DFF]/35 to-[#9270FF]/35 shadow-[0_0_50px_rgba(76,141,255,0.3)] backdrop-blur-xl" />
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

      <div className="pointer-events-none absolute bottom-2 right-4 hidden items-center gap-1.5 rounded-full border border-white/10 bg-[#101827]/70 px-3 py-1 text-[11px] font-medium tracking-wide text-[#9CA8B8] backdrop-blur-md sm:flex">
        <span className="h-1.5 w-1.5 rounded-full bg-[#4C8DFF]" />
        Interactive 3D · Drag to orbit
      </div>
    </div>
  );
}
