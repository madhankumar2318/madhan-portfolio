"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  if (!open) return null;

  const { personal } = PORTFOLIO_DATA;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${personal.displayName} Resume Preview`}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#040917]/90 p-3 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#7698FF]/25 bg-[#050C1F] shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#4C8DFF]/30 bg-[#4C8DFF]/15 text-[#4C8DFF]">
              <FileText className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-[#F5F7FA]">
                {personal.displayName} — Resume
              </h2>
              <p className="font-mono text-[11px] text-[#9CA8B8]">
                Madhan_Kumar_S_Resume.pdf
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={personal.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-[#4C8DFF]/50 hover:bg-white/[0.1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF]"
            >
              <span>Open PDF</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={personal.resumePath}
              download="Madhan_Kumar_S_Resume.pdf"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#4C8DFF] px-3.5 py-1.5 text-xs font-semibold text-[#040917] transition-colors hover:bg-[#669eff] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-[#F5F7FA] transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Desktop Inline Original PDF Viewer */}
        <div className="hidden flex-1 bg-[#0A132B] sm:block">
          <iframe
            src={`${personal.resumePath}#view=FitH`}
            title={`${personal.displayName} Resume PDF`}
            className="h-[78vh] w-full border-0 bg-white"
          />
        </div>

        {/* Mobile Exact Rendered Page of Original PDF */}
        <div className="flex-1 overflow-y-auto bg-[#161D31] p-2.5 sm:hidden">
          <Image
            src="/images/resume-page.png"
            alt={`${personal.displayName} Resume`}
            width={2448}
            height={3168}
            quality={95}
            sizes="96vw"
            priority
            className="block h-auto w-full rounded-sm bg-white shadow-[0_12px_36px_rgba(0,0,0,0.65)] ring-1 ring-black/15"
          />
        </div>
      </div>
    </div>
  );
}
