"use client";

import { motion } from "framer-motion";
import { ExternalLink, Layers } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import ProjectPreview from "./ProjectPreview";
import TiltCard from "./TiltCard";

export default function Projects() {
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
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-widest text-[#4C8DFF] uppercase">
            Selected Work
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-3 text-base text-[#9CA8B8]">
            Full-stack systems combining Spring Boot backends, modern React &amp;
            Next.js interfaces, and applied AI workflows.
          </p>
        </motion.div>

        <div className="mt-12 space-y-10">
          {PORTFOLIO_DATA.projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <TiltCard maxTilt={3}>
                <div className="glass-panel group overflow-hidden rounded-3xl p-6 transition-colors hover:border-[#4C8DFF]/30 sm:p-8">
                  <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
                    {/* Visual Preview Column */}
                    <div
                      className={`lg:col-span-5 ${
                        index % 2 === 1 ? "lg:order-2" : ""
                      }`}
                    >
                      <ProjectPreview type={project.previewType} />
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
                            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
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

                        <p className="mt-2 text-sm leading-relaxed text-[#9CA8B8]">
                          {project.purpose}
                        </p>

                        {/* Key Features */}
                        <div className="mt-5">
                          <h4 className="font-mono text-[11px] font-medium tracking-wider text-[#9CA8B8] uppercase">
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

                        {/* Tech Stack Tags */}
                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-white/10 bg-[#080B12]/70 px-2.5 py-1 font-mono text-xs text-[#F5F7FA]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-[#F5F7FA] transition-colors hover:border-[#4C8DFF]/50 hover:bg-white/[0.1]"
                          >
                            <GithubIcon className="h-4 w-4" />
                            <span>GitHub</span>
                          </a>
                        ) : (
                          <span
                            title="Add verified repository URL in src/data/portfolio.ts"
                            className="inline-flex min-h-[42px] cursor-default items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-[#9CA8B8]"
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
                            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#4C8DFF] px-4 py-2 text-xs font-semibold text-[#080B12] transition-colors hover:bg-[#669eff]"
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
              </TiltCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
