"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative scroll-mt-24 overflow-hidden bg-[#040917] py-20 sm:py-28"
    >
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
          <p className="font-mono text-xs font-medium tracking-widest text-[#4C8DFF] uppercase">
            Credentials
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl">
            Certifications &amp; Learning
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PORTFOLIO_DATA.certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="glass-panel flex flex-col justify-between rounded-2xl p-5 transition-all hover:-translate-y-1 hover:border-[#9270FF]/35"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#7698FF]/15 bg-[#040917]/80">
                  <Award className="h-5 w-5 text-[#9270FF]" aria-hidden="true" />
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
                <p className="mt-1.5 font-mono text-xs text-[#4C8DFF]">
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
