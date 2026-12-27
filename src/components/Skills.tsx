"use client";

import { motion } from "framer-motion";
import { Cloud, Code2, Cpu, Database, GitBranch } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  AwsIcon,
  DockerIcon,
  GithubIcon,
  GitLogoIcon,
  JavaIcon,
  SpringBootIcon,
} from "./BrandIcons";
import SectionDivider from "./SectionDivider";
import SectionHeader from "./SectionHeader";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  "Programming Languages": (
    <Code2 className="h-5 w-5 text-[#4C8DFF]" aria-hidden="true" />
  ),
  Frameworks: <Cpu className="h-5 w-5 text-[#9270FF]" aria-hidden="true" />,
  "Cloud & DevOps": (
    <Cloud className="h-5 w-5 text-[#4C8DFF]" aria-hidden="true" />
  ),
  "Developer Tools": (
    <GitBranch className="h-5 w-5 text-[#9270FF]" aria-hidden="true" />
  ),
};

const SKILL_ICONS: Record<string, React.ReactNode> = {
  Java: <JavaIcon className="h-4 w-4" />,
  SQL: <Database className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />,
  "Spring Boot": <SpringBootIcon className="h-4 w-4" />,
  Docker: <DockerIcon className="h-4 w-4" />,
  AWS: <AwsIcon className="h-4 w-4" />,
  Git: <GitLogoIcon className="h-4 w-4" />,
  GitHub: <GithubIcon className="h-4 w-4" />,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#040917] via-[#0A183B]/85 to-[#040917] py-20 sm:py-28"
    >
      <SectionDivider accent="violet" />
      <div
        className="bg-grid-stage pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      {/* Warm-lamp amber + electric-blue radial studio lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(45% 55% at 18% 35%, rgba(245, 158, 11, 0.05) 0%, transparent 72%), radial-gradient(50% 60% at 82% 62%, rgba(76, 141, 255, 0.09) 0%, transparent 74%)",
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
            eyebrow="Capabilities"
            title="Technical Skills"
            description="Core languages, backend frameworks, cloud platforms, and developer tools I use to design and ship software."
            accent="violet"
          />
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {PORTFOLIO_DATA.skills.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <div className="glass-panel group flex h-full flex-col rounded-2xl p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#4C8DFF]/40 hover:shadow-[0_20px_44px_rgba(2,6,18,0.65)] sm:p-6">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#7698FF]/15 bg-[#040917]/80 transition-colors duration-300 group-hover:border-[#4C8DFF]/45">
                      {CATEGORY_ICONS[group.category] ?? (
                        <Code2 className="h-5 w-5 text-[#4C8DFF]" />
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-[#F5F7FA]">
                      {group.category}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#9CA8B8]">
                    {group.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-col gap-3">
                  {group.items.map((skill) => (
                    <div
                      key={skill}
                      className="group/skill flex items-center gap-3 rounded-xl border border-[#7698FF]/15 bg-[#040917]/75 px-3.5 py-2.5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-[1.01] hover:border-[#4C8DFF] hover:bg-[#4C8DFF]/[0.07] hover:shadow-[0_10px_24px_rgba(76,141,255,0.14)]"
                    >
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#7698FF]/18 bg-[#08142F]/85 text-[#4C8DFF] transition-colors duration-200 group-hover/skill:border-[#4C8DFF]/50 group-hover/skill:bg-[#4C8DFF]/15 group-hover/skill:text-[#89AFFF]"
                        aria-hidden="true"
                      >
                        {SKILL_ICONS[skill] ?? (
                          <Code2
                            className="h-4 w-4"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      <span className="text-sm font-semibold text-[#F5F7FA]">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
