"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14"
        >
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium tracking-widest text-[#4C8DFF] uppercase">
              Profile
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl">
              About Me
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#9CA8B8] sm:text-lg">
              {PORTFOLIO_DATA.personal.aboutIntro}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="glass-panel rounded-2xl p-4">
                <p className="font-mono text-[11px] tracking-wider text-[#9CA8B8] uppercase">
                  Focus
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#F5F7FA]">
                  Full-Stack &amp; AI
                </p>
              </div>
              <div className="glass-panel rounded-2xl p-4">
                <p className="font-mono text-[11px] tracking-wider text-[#9CA8B8] uppercase">
                  Core Stack
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#F5F7FA]">
                  Java · Spring Boot · Next.js
                </p>
              </div>
            </div>
          </div>

          {/* Right Education Column */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <GraduationCap
                className="h-5 w-5 text-[#9270FF]"
                aria-hidden="true"
              />
              <h3 className="text-lg font-semibold text-[#F5F7FA]">
                Education
              </h3>
            </div>

            <div className="mt-6 space-y-5">
              {PORTFOLIO_DATA.education.map((edu, index) => (
                <motion.div
                  key={edu.institution}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                  className="glass-panel relative overflow-hidden rounded-2xl p-6 transition-colors hover:border-white/15"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h4 className="text-lg font-semibold text-[#F5F7FA]">
                        {edu.institution}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-[#4C8DFF]">
                        {edu.degree}
                      </p>
                    </div>
                    <span className="rounded-full border border-[#9270FF]/30 bg-[#9270FF]/12 px-3 py-1 font-mono text-xs font-medium text-[#F5F7FA]">
                      {edu.score}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#9CA8B8]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#4C8DFF]" aria-hidden="true" />
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#9270FF]" aria-hidden="true" />
                      {edu.location}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
