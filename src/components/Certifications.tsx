"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import SectionDivider from "./SectionDivider";
import SectionHeader from "./SectionHeader";
import TiltCard from "./TiltCard";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative scroll-mt-24 overflow-hidden bg-[#040917] py-20 sm:py-28"
    >
      <SectionDivider accent="blue" />
      {/* Subtle cool studio wash */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(55% 60% at 50% 45%, rgba(76, 141, 255, 0.055) 0%, rgba(139, 92, 246, 0.03) 48%, transparent 78%)",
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
            eyebrow="Credentials"
            title="Certifications & Learning"
            accent="blue"
          />
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PORTFOLIO_DATA.certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
            >
              <TiltCard className="h-full" maxTilt={5}>
                <div className="glass-panel flex h-full flex-col justify-between rounded-2xl p-5 [transform-style:preserve-3d] transition-colors hover:border-[#9270FF]/35">
                  <div className="[transform-style:preserve-3d]">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#7698FF]/15 bg-[#040917]/80 transition-all duration-300 ease-out motion-reduce:transition-none md:group-hover/tilt:[transform:translateZ(24px)] md:group-hover/tilt:border-[#9270FF]/45 md:group-hover/tilt:shadow-[0_12px_24px_rgba(2,6,18,0.6)]">
                      <Award
                        className="h-5 w-5 text-[#9270FF]"
                        aria-hidden="true"
                      />
                    </div>

                    {cert.imageUrl && (
                      <div className="mt-4 overflow-hidden rounded-xl border border-white/10">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={cert.imageUrl}
                          alt={`${cert.title} certificate`}
                          className="h-32 w-full object-cover"
                        />
                      </div>
                    )}

                    <h3 className="mt-4 text-base font-semibold leading-snug text-[#F5F7FA] transition-transform duration-300 ease-out motion-reduce:transition-none md:group-hover/tilt:[transform:translateZ(14px)]">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs text-[#4C8DFF] transition-transform duration-300 ease-out motion-reduce:transition-none md:group-hover/tilt:[transform:translateZ(10px)]">
                      {cert.issuer}
                    </p>
                  </div>

                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#9CA8B8] transition-colors hover:text-[#F5F7FA]"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
