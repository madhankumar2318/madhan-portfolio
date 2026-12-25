"use client";

import { useEffect, useRef } from "react";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

const RESUME_PDF_PROJECTS = [
  {
    title: "Autonomous AI Knowledge Worker",
    stack: "Spring Boot, Next.js, TypeScript, Docker, RAG, Render",
    bullets: [
      "Built an interactive dashboard using Next.js for live news, stock tracking, and web search.",
      "Implemented real-time AI chat streaming and RAG document search to extract insights from uploaded files.",
      "Developed secure RESTful APIs with Spring Boot and PostgreSQL, containerized using Docker.",
    ],
  },
  {
    title: "AI Grievance System",
    stack: "Spring Boot, Next.js, TypeScript, React, Supabase, Vercel",
    bullets: [
      "Built a full-stack civic portal with role-based access for Citizens, Officers, Collectors, and Chief, secured with BCrypt, JWT, and Supabase RLS.",
      "Integrated Google Gemini AI to analyze complaint text and photos for automated 5-department routing, priority tagging, and duplicate detection.",
      "Designed Supabase PostgreSQL data models with real-time in-app notifications, live GPS map tracking, Before-and-After proof, and PDF reports.",
    ],
  },
  {
    title: "CircleLend",
    stack: "Spring Boot, React, Tailwind CSS, REST APIs, JWT",
    bullets: [
      "Built a full-stack community lending web app using Spring Boot, React, and PostgreSQL so neighbors can safely borrow and lend everyday items.",
      "Added location radius filtering, date-conflict checks, and 6-digit PIN/QR handover verification with downloadable PDF receipts.",
      "Secured REST APIs with JWT authentication, email password reset, and live camera/photo condition snapshots for deposit protection.",
    ],
  },
] as const;

function PdfSectionHeading({ title }: { title: string }) {
  return (
    <h4 className="border-b border-[#1F2937] pb-0.5 text-[11px] font-bold tracking-[0.08em] text-[#111827] uppercase">
      {title}
    </h4>
  );
}

function formatPdfPeriod(period: string): string {
  return period.replace(/August/g, "Aug.").replace(/September/g, "Sep.");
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

  const { personal, socials, education, skills, experience, certifications } =
    PORTFOLIO_DATA;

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

        {/* Desktop Inline PDF Viewer */}
        <div className="hidden flex-1 bg-[#0A132B] sm:block">
          <iframe
            src={`${personal.resumePath}#view=FitH`}
            title={`${personal.displayName} Resume PDF`}
            className="h-[78vh] w-full border-0 bg-white"
          />
        </div>

        {/* Mobile White-Paper PDF Sheet Preview (mobile browsers cannot render inline PDF iframes) */}
        <div className="flex-1 overflow-y-auto bg-[#161D31] p-2.5 sm:hidden">
          <div
            className="mx-auto rounded-sm bg-white p-4 text-[#111827] shadow-[0_12px_36px_rgba(0,0,0,0.65)] ring-1 ring-black/15"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            {/* PDF Header */}
            <div className="text-center">
              <h3 className="text-lg font-bold tracking-tight text-[#111827]">
                {personal.displayName}
              </h3>
              <p className="mt-1 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-[10px] leading-snug text-[#1F2937]">
                <span>{personal.phone}</span>
                <span aria-hidden="true">|</span>
                <a
                  href={`mailto:${personal.email}`}
                  className="underline decoration-[#374151]/60 underline-offset-2"
                >
                  {personal.email}
                </a>
                {socials.linkedin.url && (
                  <>
                    <span aria-hidden="true">|</span>
                    <a
                      href={socials.linkedin.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#374151]/60 underline-offset-2"
                    >
                      LinkedIn
                    </a>
                  </>
                )}
                {socials.github.url && (
                  <>
                    <span aria-hidden="true">|</span>
                    <a
                      href={socials.github.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#374151]/60 underline-offset-2"
                    >
                      GitHub
                    </a>
                  </>
                )}
                <span aria-hidden="true">|</span>
                <a
                  href="#home"
                  onClick={onClose}
                  className="underline decoration-[#374151]/60 underline-offset-2"
                >
                  Portfolio
                </a>
              </p>
            </div>

            {/* Education */}
            <div className="mt-3.5 space-y-1.5">
              <PdfSectionHeading title="Education" />
              {education.map((edu) => (
                <div key={edu.institution} className="text-[10.5px] leading-snug">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-bold text-[#111827]">
                      {edu.institution}
                    </span>
                    <span className="shrink-0 text-[10px] text-[#374151]">
                      {edu.location}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 italic text-[#374151]">
                    <span>
                      {edu.degree === "Higher Secondary & Secondary Education"
                        ? edu.score
                        : `${edu.degree} — ${edu.score}`}
                    </span>
                    <span className="shrink-0 text-[10px]">
                      {formatPdfPeriod(edu.period)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Technical Skills */}
            <div className="mt-3 space-y-1">
              <PdfSectionHeading title="Technical Skills" />
              <div className="space-y-0.5 text-[10.5px] leading-snug text-[#1F2937]">
                {skills.map((group) => (
                  <p key={group.category}>
                    <span className="font-bold text-[#111827]">
                      {group.category === "Programming Languages"
                        ? "Languages"
                        : group.category}
                      :
                    </span>{" "}
                    {group.items.join(", ")}
                  </p>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className="mt-3 space-y-1.5">
              <PdfSectionHeading title="Experience" />
              {experience.map((exp) => (
                <div key={exp.company} className="text-[10.5px] leading-snug">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                    <span className="font-bold text-[#111827]">
                      {exp.role}
                    </span>
                    <span className="shrink-0 text-[10px] text-[#374151]">
                      {formatPdfPeriod(exp.duration)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 italic text-[#374151]">
                    <span>{exp.company}</span>
                    <span className="shrink-0 text-[10px]">{exp.location}</span>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[10px] text-[#1F2937]">
                    {exp.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Projects */}
            <div className="mt-3 space-y-2">
              <PdfSectionHeading title="Projects" />
              {RESUME_PDF_PROJECTS.map((proj) => (
                <div key={proj.title} className="text-[10.5px] leading-snug">
                  <p className="font-bold text-[#111827]">{proj.title}</p>
                  <p className="italic text-[10px] text-[#374151]">
                    {proj.stack}
                  </p>
                  <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[10px] text-[#1F2937]">
                    {proj.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="mt-3 space-y-1">
              <PdfSectionHeading title="Certifications" />
              <div className="space-y-0.5 text-[10.5px] leading-snug text-[#1F2937]">
                {certifications.map((cert) => (
                  <p key={cert.title}>
                    <span className="font-bold text-[#111827]">
                      {cert.title}
                    </span>{" "}
                    — {cert.issuer}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
