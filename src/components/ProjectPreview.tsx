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

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen]);

  const domain = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : project.id;

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-[#7698FF]/18 bg-[#040917] shadow-[0_20px_50px_rgba(2,6,18,0.6)] transition-colors duration-300 hover:border-[#4C8DFF]/45">
        {/* Full Uncropped Project Screenshot (exact natural aspect ratio & crisp downscaling) */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`View full screenshot of ${project.title}`}
          title={`View full preview of ${project.title}`}
          className="group/preview relative block w-full cursor-pointer overflow-hidden bg-[#040917] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4C8DFF]"
        >
          <Image
            src={project.imageSrc}
            alt={project.imageAlt}
            width={project.imageWidth}
            height={project.imageHeight}
            quality={95}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 92vw, 750px"
            className="block h-auto w-full transition-transform duration-500 ease-out group-hover/preview:scale-[1.015] motion-reduce:transform-none motion-reduce:transition-none"
          />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-3 inline-flex translate-y-1 items-center gap-1.5 rounded-full border border-[#7698FF]/30 bg-[#040917]/80 px-3 py-1.5 font-mono text-[11px] font-medium text-[#F5F7FA] opacity-0 shadow-[0_8px_24px_rgba(2,6,18,0.7)] backdrop-blur-md transition-all duration-300 ease-out group-hover/preview:translate-y-0 group-hover/preview:opacity-100 group-focus-visible/preview:translate-y-0 group-focus-visible/preview:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none"
          >
            <Maximize2 className="h-3 w-3 text-[#4C8DFF]" />
            <span>Full Preview</span>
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

            <div className="flex max-h-[82vh] items-center justify-center overflow-auto bg-[#040917] p-2 sm:p-4">
              <Image
                src={project.imageSrc}
                alt={project.imageAlt}
                width={project.imageWidth}
                height={project.imageHeight}
                unoptimized
                className="h-auto max-h-[78vh] w-auto max-w-full rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
