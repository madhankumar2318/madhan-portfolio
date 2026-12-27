"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  AnthropicIcon,
  HackerRankIcon,
  MicrosoftIcon,
  NptelIcon,
  UdemyIcon,
} from "./BrandIcons";
import SectionDivider from "./SectionDivider";
import SectionHeader from "./SectionHeader";

const ISSUER_ICONS: Record<string, React.ReactNode> = {
  Microsoft: <MicrosoftIcon className="h-5 w-5" />,
  NPTEL: <NptelIcon className="h-5 w-5" />,
  Udemy: <UdemyIcon className="h-5 w-5" />,
  Anthropic: <AnthropicIcon className="h-5 w-5" />,
  HackerRank: <HackerRankIcon className="h-5 w-5" />,
};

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

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_DATA.certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="glass-panel group flex flex-col justify-between rounded-2xl p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#9270FF]/50 hover:shadow-[0_18px_40px_rgba(2,6,18,0.65)]"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#7698FF]/15 bg-[#040917]/80 text-[#9270FF] transition-colors duration-300 group-hover:border-[#9270FF]/45 group-hover:bg-[#9270FF]/12 group-hover:text-[#B49BFF]">
                  {ISSUER_ICONS[cert.issuer] ?? (
                    <Award className="h-5 w-5" aria-hidden="true" />
                  )}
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

                <h3 className="mt-4 text-base font-semibold leading-snug text-[#F5F7FA]">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
                <p className="text-xs font-medium text-[#89AFFF]">
                  {cert.issuer}
                </p>

                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#9CA8B8] transition-colors hover:text-[#F5F7FA]"
                  >
                    <span>Verify</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
