"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Layers } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { GithubIcon } from "./BrandIcons";
import ProjectPreview from "./ProjectPreview";
import SectionDivider from "./SectionDivider";
import SectionHeader from "./SectionHeader";

export default function Projects() {
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  const toggleTech = (tech: string) => {
    setSelectedTech((prev) => (prev === tech ? null : tech));
  };

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#040917] via-[#091436]/85 to-[#040917] py-20 sm:py-28"
    >
      <SectionDivider accent="violet" />
      <div
        className="bg-grid-stage pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      {/* Royal-violet & electric-blue centerpiece stage glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(52% 38% at 78% 22%, rgba(124, 58, 237, 0.1) 0%, transparent 72%), radial-gradient(48% 38% at 20% 56%, rgba(76, 141, 255, 0.085) 0%, transparent 72%), radial-gradient(50% 35% at 75% 84%, rgba(139, 92, 246, 0.08) 0%, transparent 74%)",
        }}
      />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <SectionHeader
              eyebrow="Selected Work"
              title="Featured Projects"
              description="Full-stack systems combining Spring Boot backends, modern React & Next.js interfaces, and applied AI workflows."
              accent="violet"
            />
          </div>

          {selectedTech && (
            <button
              type="button"
              onClick={() => setSelectedTech(null)}
              className="self-start rounded-full border border-[#4C8DFF]/40 bg-[#4C8DFF]/15 px-3.5 py-1.5 font-mono text-xs text-[#F5F7FA] transition-colors hover:bg-[#4C8DFF]/25 sm:self-auto"
            >
              Highlighting: {selectedTech} ×
            </button>
          )}
        </motion.div>

        <div className="mt-12 space-y-10">
          {PORTFOLIO_DATA.projects.map((project, index) => {
            const matchesSelectedTech =
              selectedTech !== null && project.stack.includes(selectedTech);
            const isReversed = index % 2 === 1;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                {/* Animated Border Beam Wrapper (card stays completely stationary) */}
                <div
                  className={`group relative overflow-hidden rounded-3xl p-[1.5px] transition-all duration-300 ${
                    matchesSelectedTech
                      ? "bg-gradient-to-br from-[#4C8DFF]/70 via-[#9270FF]/50 to-white/10 shadow-[0_0_40px_rgba(76,141,255,0.14)]"
                      : "bg-white/[0.08] hover:shadow-[0_20px_50px_rgba(2,6,18,0.6)]"
                  }`}
                >
                  {/* Luminous electric-blue & violet beam tracing the border on hover */}
                  <div
                    aria-hidden="true"
                    className={`animate-border-beam pointer-events-none absolute -inset-[100%] transition-opacity duration-500 ${
                      matchesSelectedTech
                        ? "opacity-75"
                        : "opacity-0 group-hover:opacity-100"
                    }`}
                    style={{
                      background:
                        "conic-gradient(from 0deg, transparent 0deg 280deg, rgba(76, 141, 255, 0.7) 320deg, rgba(139, 92, 246, 0.75) 350deg, transparent 360deg)",
                    }}
                  />
                  <div className="relative overflow-hidden rounded-[22.5px] bg-[#050C1F]">
                    <div className="glass-panel rounded-[22.5px] p-4 sm:p-8">
                      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-5">
                        {/* Block A: Visual Preview */}
                        <div
                          className={`lg:col-span-6 lg:row-start-1 ${
                            isReversed ? "lg:col-start-7" : "lg:col-start-1"
                          }`}
                        >
                          <ProjectPreview project={project} />
                        </div>

                        {/* Block B: Project Info & Features */}
                        <div
                          className={`flex flex-col justify-between lg:col-span-6 lg:row-start-1 lg:row-span-2 ${
                            isReversed ? "lg:col-start-1" : "lg:col-start-7"
                          }`}
                        >
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-[#4C8DFF]">
                                <Layers
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                PROJECT {project.number}
                              </span>
                              <span className="text-xs text-[#9CA8B8]">
                                {project.subtitle}
                              </span>
                            </div>

                            <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-[#F5F7FA] sm:text-3xl">
                              {project.title}
                            </h3>

                            <p className="mt-3 text-sm leading-relaxed text-[#F5F7FA]/90 sm:text-base">
                              {project.overview}
                            </p>

                            <div className="mt-5 border-t border-white/[0.07] pt-4">
                              <p className="text-sm leading-relaxed text-[#9CA8B8]">
                                {project.purpose}
                              </p>

                              <h4 className="mt-4 font-mono text-[11px] font-medium tracking-wider text-[#9CA8B8] uppercase">
                                Key Features
                              </h4>
                              <ul className="mt-2.5 grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
                                {project.features.map((feature) => (
                                  <li
                                    key={feature}
                                    className="flex items-start gap-2 text-xs leading-relaxed text-[#9CA8B8] sm:text-sm"
                                  >
                                    <span
                                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4C8DFF]"
                                      aria-hidden="true"
                                    />
                                    <span>{feature}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>

                        {/* Block C: Tech Stack & Action Buttons (directly under Preview on desktop, bottom on mobile) */}
                        <div
                          className={`flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-4 lg:col-span-6 lg:row-start-2 lg:border-t-0 lg:pt-0 ${
                            isReversed ? "lg:col-start-7" : "lg:col-start-1"
                          }`}
                        >
                          {/* Interactive Technology Stack Tags */}
                          <div
                            className="flex flex-wrap gap-2"
                            role="group"
                            aria-label={`${project.title} technologies`}
                          >
                            {project.stack.map((tech) => {
                              const isSelected = selectedTech === tech;
                              return (
                                <button
                                  key={tech}
                                  type="button"
                                  onClick={() => toggleTech(tech)}
                                  aria-pressed={isSelected}
                                  title={`Highlight projects using ${tech}`}
                                  className={`min-h-[30px] rounded-lg border px-2.5 py-1 font-mono text-xs transition-all active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF] ${
                                    isSelected
                                      ? "border-[#4C8DFF] bg-[#4C8DFF]/20 text-[#F5F7FA] shadow-[0_0_16px_rgba(76,141,255,0.25)]"
                                      : "border-[#7698FF]/15 bg-[#040917]/75 text-[#F5F7FA] hover:border-[#4C8DFF]/45 hover:bg-[#4C8DFF]/10"
                                  }`}
                                >
                                  {tech}
                                </button>
                              );
                            })}
                          </div>

                          {/* Action Buttons */}
                          <div className="flex flex-wrap items-center gap-3">
                            {project.githubUrl ? (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-[#F5F7FA] transition-all hover:border-[#4C8DFF]/50 hover:bg-white/[0.1] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF]"
                              >
                                <GithubIcon className="h-4 w-4" />
                                <span>GitHub</span>
                              </a>
                            ) : (
                              <span
                                title="Add verified repository URL in src/data/portfolio.ts"
                                className="inline-flex min-h-[44px] cursor-default items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-[#9CA8B8]"
                              >
                                <GithubIcon className="h-4 w-4" />
                                <span>GitHub (Link Pending)</span>
                              </span>
                            )}

                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#4C8DFF] px-4 py-2 text-xs font-semibold text-[#040917] transition-all hover:bg-[#669eff] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                              >
                                <span>Live Demo</span>
                                <ExternalLink
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
