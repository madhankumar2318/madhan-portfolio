"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const railScaleY = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <section
      id="experience"
      className="relative scroll-mt-24 overflow-hidden bg-[#040917] py-20 sm:py-28"
    >
      {/* Focused blue-to-violet glow behind the timeline */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(48% 60% at 22% 55%, rgba(76, 141, 255, 0.075) 0%, rgba(139, 92, 246, 0.055) 45%, transparent 76%)",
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
          <p className="font-mono text-xs font-medium tracking-widest text-[#4C8DFF] uppercase">
            Career Timeline
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl">
            Professional Experience
          </h2>
        </motion.div>

        <div ref={timelineRef} className="relative mt-12 pl-6 sm:pl-10">
          {/* Background track rail */}
          <div
            className="absolute top-2 bottom-2 left-2 w-px bg-white/10 sm:left-3"
            aria-hidden="true"
          />
          {/* Animated timeline progression rail */}
          <motion.div
            style={{ scaleY: railScaleY }}
            className="absolute top-2 bottom-2 left-2 w-px origin-top bg-gradient-to-b from-[#4C8DFF] via-[#9270FF] to-[#4C8DFF]/30 sm:left-3"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {PORTFOLIO_DATA.experience.map((item) => (
              <motion.article
                key={`${item.company}-${item.duration}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                {/* Timeline node */}
                <span
                  className="absolute -left-[22px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-[#4C8DFF] bg-[#040917] shadow-[0_0_14px_rgba(76,141,255,0.65)] sm:-left-[34px]"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4C8DFF]" />
                </span>

                <div className="glass-panel rounded-2xl p-5 transition-colors hover:border-[#4C8DFF]/30 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-center">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-medium text-[#4C8DFF]">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{item.company}</span>
                      </div>
                      <h3 className="mt-1.5 text-xl font-semibold text-[#F5F7FA] sm:text-2xl">
                        {item.role}
                      </h3>
                    </div>

                    <div className="flex flex-col gap-1.5 text-xs text-[#9CA8B8] sm:items-end">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[#F5F7FA]">
                        <Calendar
                          className="h-3.5 w-3.5 text-[#4C8DFF]"
                          aria-hidden="true"
                        />
                        {item.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin
                          className="h-3.5 w-3.5 text-[#9270FF]"
                          aria-hidden="true"
                        />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {item.responsibilities.map((resp) => (
                      <li
                        key={resp}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#9CA8B8] sm:text-base"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4C8DFF]"
                          aria-hidden="true"
                        />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
