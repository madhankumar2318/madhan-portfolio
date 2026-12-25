"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ExternalLink, Layers } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { GithubIcon } from "./BrandIcons";
import ProjectPreview from "./ProjectPreview";
import TiltCard from "./TiltCard";

export default function Projects() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    [PORTFOLIO_DATA.projects[0].id]: true,
  });
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleTech = (tech: string) => {
    setSelectedTech((prev) => (prev === tech ? null : tech));
  };

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 border-t border-white/[0.06] bg-[#101827]/25 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-widest text-[#4C8DFF] uppercase">
              Selected Work
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-3 text-base text-[#9CA8B8]">
              Full-stack systems combining Spring Boot backends, modern React
              &amp; Next.js interfaces, and applied AI workflows.
            </p>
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
            const isExpanded = Boolean(expandedIds[project.id]);
            const matchesSelectedTech =
              selectedTech !== null && project.stack.includes(selectedTech);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <TiltCard maxTilt={3}>
                  {/* Animated subtle gradient border wrapper */}
                  <div
                    className={`group relative rounded-3xl p-[1px] transition-all duration-300 ${
                      matchesSelectedTech
                        ? "bg-gradient-to-br from-[#4C8DFF]/70 via-[#9270FF]/50 to-white/10 shadow-[0_0_40px_rgba(76,141,255,0.14)]"
                        : "bg-gradient-to-br from-white/12 via-white/[0.04] to-transparent hover:from-[#4C8DFF]/45 hover:via-[#9270FF]/30 hover:to-white/10"
                    }`}
                  >
                    <div className="glass-panel overflow-hidden rounded-[23px] p-4 sm:p-8">
                      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
                        {/* Visual Preview Column */}
                        <div
                          className={`overflow-hidden rounded-xl lg:col-span-5 ${
                            index % 2 === 1 ? "lg:order-2" : ""
                          }`}
                        >
                          <div className="h-full transition-transform duration-500 ease-out md:group-hover:scale-[1.02]">
                            <ProjectPreview type={project.previewType} />
                          </div>
                        </div>

                        {/* Details Column */}
                        <div
                          className={`flex flex-col justify-between lg:col-span-7 ${
                            index % 2 === 1 ? "lg:order-1" : ""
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

                            {/* Interactive Technology Stack Tags */}
                            <div
                              className="mt-4 flex flex-wrap gap-2"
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
                                        : "border-white/10 bg-[#080B12]/70 text-[#F5F7FA] hover:border-[#4C8DFF]/45 hover:bg-[#4C8DFF]/10"
                                    }`}
                                  >
                                    {tech}
                                  </button>
                                );
                              })}
                            </div>

                            {/* Expandable Architecture & Features */}
                            <AnimatePresence initial={false}>
                              {isExpanded && (
                                <motion.div
                                  id={`project-details-${project.id}`}
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{
                                    duration: 0.28,
                                    ease: "easeInOut",
                                  }}
                                  className="overflow-hidden"
                                >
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
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>

                          {/* Action Buttons */}
                          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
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
                                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#4C8DFF] px-4 py-2 text-xs font-semibold text-[#080B12] transition-all hover:bg-[#669eff] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                >
                                  <span>Live Demo</span>
                                  <ExternalLink
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                </a>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => toggleExpand(project.id)}
                              aria-expanded={isExpanded}
                              aria-controls={`project-details-${project.id}`}
                              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/10 bg-[#080B12]/60 px-3.5 py-2 text-xs font-medium text-[#9CA8B8] transition-colors hover:border-[#4C8DFF]/40 hover:text-[#F5F7FA] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF]"
                            >
                              <span>
                                {isExpanded ? "Hide Details" : "View Details"}
                              </span>
                              <ChevronDown
                                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                  isExpanded ? "rotate-180" : ""
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
