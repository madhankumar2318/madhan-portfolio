"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cloud, Code2, Cpu, GitBranch } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import TiltCard from "./TiltCard";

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

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const categories = [
    "All",
    ...PORTFOLIO_DATA.skills.map((group) => group.category),
  ];

  const visibleSkills =
    activeCategory === "All"
      ? PORTFOLIO_DATA.skills
      : PORTFOLIO_DATA.skills.filter(
          (group) => group.category === activeCategory
        );

  return (
    <section
      id="skills"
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
            Capabilities
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl">
            Technical Arsenal
          </h2>
          <p className="mt-3 text-base text-[#9CA8B8]">
            Core languages, backend frameworks, cloud platforms, and developer
            tools I use to design and ship software.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter skills by category"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-medium transition-colors active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF] ${
                  isActive
                    ? "text-[#F5F7FA]"
                    : "border border-white/[0.08] bg-[#080B12]/50 text-[#9CA8B8] hover:border-white/20 hover:text-[#F5F7FA]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl border border-[#4C8DFF]/40 bg-[#4C8DFF]/15"
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((group) => (
              <motion.div
                key={group.category}
                layout
                initial={{ opacity: 0, scale: 0.97, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <TiltCard className="h-full" maxTilt={5}>
                  <div className="glass-panel group/card flex h-full flex-col justify-between rounded-2xl p-5 transition-colors hover:border-[#4C8DFF]/35 sm:p-6">
                    <div>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#080B12]/70 transition-transform duration-300 group-hover/card:scale-110 group-hover/card:border-[#4C8DFF]/40">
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

                    <div className="mt-6 flex flex-wrap gap-3">
                      {group.items.map((skill) => (
                        <div
                          key={skill.name}
                          className="flex flex-col rounded-xl border border-white/10 bg-[#080B12]/65 px-4 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4C8DFF]/45"
                        >
                          <span className="text-sm font-semibold text-[#F5F7FA]">
                            {skill.name}
                          </span>
                          <span className="mt-0.5 text-xs text-[#9CA8B8]">
                            {skill.detail}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
