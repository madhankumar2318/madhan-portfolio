"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ExternalLink, Maximize2, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectPreviewProps {
  project: ProjectItem;
}

export default function ProjectPreview({ project }: ProjectPreviewProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  const domain = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : project.id;

  const aspectClass =
    project.imageAspect === "standard" ? "aspect-[4/3]" : "aspect-[19/10]";

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-[#7698FF]/18 bg-[#040917] shadow-[0_20px_50px_rgba(2,6,18,0.6)]">
        {/* Sleek Dark Browser Window Chrome */}
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-[#071127]/90 px-3.5 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>

          <span className="truncate rounded-md border border-white/[0.06] bg-[#040917]/80 px-2.5 py-0.5 font-mono text-[10px] text-[#9CA8B8]">
            {domain}
          </span>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Expand ${project.title} preview`}
            title="Expand preview"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[#9CA8B8] transition-colors hover:bg-white/10 hover:text-[#F5F7FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF]"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Full Widescreen Project Screenshot (zero side cropping on desktop & mobile) */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`View full screenshot of ${project.title}`}
          className="group/img relative block w-full overflow-hidden bg-[#040917] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4C8DFF]"
        >
          <div className={`relative w-full ${aspectClass}`}>
            <Image
              src={project.imageSrc}
              alt={project.imageAlt}
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-500 ease-out md:group-hover/img:scale-[1.02]"
            />
          </div>
          <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#040917]/85 px-2.5 py-1 text-[10px] font-medium text-[#F5F7FA] opacity-0 backdrop-blur-md transition-opacity duration-200 md:group-hover/img:opacity-100">
            <Maximize2 className="h-3 w-3 text-[#4C8DFF]" aria-hidden="true" />
            Click to expand
          </span>
        </button>
      </div>

      {/* Fullscreen Lightbox Inspection Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} preview`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040917]/90 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-[#7698FF]/25 bg-[#050C1F] shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div>
                <h3 className="text-sm font-semibold text-[#F5F7FA]">
                  {project.title}
                </h3>
                <p className="font-mono text-[11px] text-[#9CA8B8]">{domain}</p>
              </div>
              <div className="flex items-center gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#4C8DFF] px-3 py-1.5 text-xs font-semibold text-[#040917] transition-colors hover:bg-[#669eff]"
                  >
                    <span>Open Live</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close preview"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-[#F5F7FA] transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              className={`relative w-full max-h-[82vh] bg-[#040917] ${aspectClass}`}
            >
              <Image
                src={project.imageSrc}
                alt={project.imageAlt}
                fill
                unoptimized
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
