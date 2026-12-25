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
  const [selectedTag, setSelectedTag] = useState<{
    projectId: string;
    tech: string;
  } | null>(null);

  const toggleTech = (projectId: string, tech: string) => {
    setSelectedTag((prev) =>
      prev?.projectId === projectId && prev.tech === tech
        ? null
        : { projectId, tech }
    );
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
          className="max-w-2xl"
        >
          <SectionHeader
            eyebrow="Selected Work"
            title="Featured Projects"
            description="Full-stack systems combining Spring Boot backends, modern React & Next.js interfaces, and applied AI workflows."
            accent="violet"
          />
        </motion.div>

        <div className="mt-12 space-y-10">
          {PORTFOLIO_DATA.projects.map((project, index) => {
            const isReversed = index % 2 === 1;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                {/* Subtle rotating border light around the project card */}
                <div className="group relative overflow-hidden rounded-3xl bg-white/[0.08] p-[1.5px] shadow-[0_12px_32px_rgba(2,6,18,0.45)] transition-all duration-300 lg:shadow-none lg:hover:shadow-[0_20px_50px_rgba(2,6,18,0.65)]">
                  <div
                    aria-hidden="true"
                    className="animate-border-beam pointer-events-none absolute -inset-[100%] opacity-75 transition-opacity duration-500 lg:opacity-0 lg:group-hover:opacity-100"
                    style={{
                      background:
                        "conic-gradient(from 0deg, transparent 0deg 265deg, rgba(76, 141, 255, 0.8) 305deg, rgba(146, 112, 255, 0.86) 340deg, transparent 360deg)",
                    }}
                  />
                  <div className="relative overflow-hidden rounded-[22.5px] bg-[#050C1F]">
                    <div className="glass-panel rounded-[22.5px] p-5 sm:p-6 lg:p-7">
                      {/* Top Header Band: Project Number, Single-Line Title & Overview */}
                      <div className="border-b border-white/[0.08] pb-5">
                        <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-[#4C8DFF]">
                          <Layers
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          PROJECT {project.number}
                        </span>

                        <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#F5F7FA] sm:text-[26px]">
                          {project.title}
                        </h3>

                        <p className="mt-2 max-w-4xl text-sm leading-relaxed text-[#F5F7FA]/90 sm:text-[15px]">
                          {project.overview}
                        </p>
                      </div>

                      {/* Balanced Middle Row: Visual Preview + Purpose & Key Features */}
                      <div className="mt-5 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
                        {/* Visual Preview (7 columns for crisp UI clarity) */}
                        <div
                          className={`lg:col-span-7 ${
                            isReversed ? "lg:order-2" : "lg:order-1"
                          }`}
                        >
                          <ProjectPreview project={project} />
                        </div>

                        {/* Purpose & Key Features (5 columns, matched height to preview) */}
                        <div
                          className={`lg:col-span-5 ${
                            isReversed ? "lg:order-1" : "lg:order-2"
                          }`}
                        >
                          <p className="text-sm leading-relaxed text-[#9CA8B8]">
                            {project.purpose}
                          </p>

                          <div className="mt-4">
                            <h4 className="font-mono text-[11px] font-medium tracking-wider text-[#9CA8B8] uppercase">
                              Key Features
                            </h4>
                            <ul className="mt-2.5 grid grid-cols-1 gap-y-2">
                              {project.features.map((feature) => (
                                <li
                                  key={feature}
                                  className="flex items-start gap-2.5 text-[13px] leading-snug text-[#B8C4D4] sm:text-sm"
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

                      {/* Bottom Footer Bar: Full-Width Tech Stack (Left) + Action Links (Right) */}
                      <div className="mt-6 flex flex-col gap-4 border-t border-white/[0.08] pt-5 lg:flex-row lg:items-center lg:justify-between">
                        {/* Interactive Technology Stack Tags */}
                        <div
                          className="flex flex-wrap items-center gap-2"
                          role="group"
                          aria-label={`${project.title} technologies`}
                        >
                          {project.stack.map((tech) => {
                            const isSelected =
                              selectedTag?.projectId === project.id &&
                              selectedTag.tech === tech;
                            return (
                              <button
                                key={tech}
                                type="button"
                                onClick={() => toggleTech(project.id, tech)}
                                aria-pressed={isSelected}
                                title={`${tech} (${project.title})`}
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
                        <div className="flex shrink-0 flex-wrap items-center gap-3">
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
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
