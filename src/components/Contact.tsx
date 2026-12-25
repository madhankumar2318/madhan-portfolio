"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  Send,
  User,
} from "lucide-react";
import { GithubIcon, LeetcodeIcon, LinkedinIcon } from "./BrandIcons";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import SectionDivider from "./SectionDivider";
import SectionHeader from "./SectionHeader";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setError(null);
    setSuccessMessage(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError("Please fill in your name, email address, and message.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Silently reject automated bot submissions that check the hidden honeypot
    if (botcheck) {
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();

    if (!accessKey) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
      const body = encodeURIComponent(
        `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
      );
      window.location.href = `mailto:${PORTFOLIO_DATA.personal.email}?subject=${subject}&body=${body}`;
      setSuccessMessage(
        `Direct email key is not configured yet—opening your email client for ${PORTFOLIO_DATA.personal.email}.`
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          subject: `Portfolio Inquiry from ${trimmedName}`,
          from_name: "Madhan Kumar S Portfolio",
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !data.success) {
        setError(
          data.message ||
            `Unable to send right now. You can email ${PORTFOLIO_DATA.personal.email} directly.`
        );
        return;
      }

      setName("");
      setEmail("");
      setMessage("");
      setSuccessMessage(
        "Message sent successfully! Thank you for reaching out—I'll reply soon."
      );
    } catch {
      setError(
        `Network error while sending. Please try again or email ${PORTFOLIO_DATA.personal.email} directly.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const { linkedin, github, leetcode } = PORTFOLIO_DATA.socials;

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#040917] via-[#091536]/85 to-[#040917] py-20 sm:py-28"
    >
      <SectionDivider accent="violet" />
      <div
        className="bg-grid-stage pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      {/* Gentle closing blue/violet horizon glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(58% 60% at 25% 65%, rgba(76, 141, 255, 0.08) 0%, transparent 72%), radial-gradient(52% 58% at 78% 55%, rgba(139, 92, 246, 0.085) 0%, transparent 74%)",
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
            eyebrow="Get In Touch"
            title="Have an idea? Let's build something meaningful."
            accent="violet"
          />
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <div className="glass-panel flex items-center gap-4 rounded-2xl p-5 sm:col-span-2 lg:col-span-1">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#040917]/80">
                <User className="h-5 w-5 text-[#4C8DFF]" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[11px] text-[#9CA8B8] uppercase">
                  Name
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#F5F7FA]">
                  {PORTFOLIO_DATA.personal.displayName}
                </p>
              </div>
            </div>

            <a
              href={`mailto:${PORTFOLIO_DATA.personal.email}`}
              className="glass-panel group flex items-center gap-4 rounded-2xl p-5 transition-colors hover:border-[#4C8DFF]/40"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#040917]/80">
                <Mail className="h-5 w-5 text-[#4C8DFF]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-[#9CA8B8] uppercase">
                  Email
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-[#F5F7FA] group-hover:text-[#4C8DFF]">
                  {PORTFOLIO_DATA.personal.email}
                </p>
              </div>
            </a>

            <a
              href={PORTFOLIO_DATA.personal.phoneHref}
              className="glass-panel group flex items-center gap-4 rounded-2xl p-5 transition-colors hover:border-[#4C8DFF]/40"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#040917]/80">
                <Phone className="h-5 w-5 text-[#9270FF]" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[11px] text-[#9CA8B8] uppercase">
                  Phone
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#F5F7FA] group-hover:text-[#4C8DFF]">
                  {PORTFOLIO_DATA.personal.phone}
                </p>
              </div>
            </a>

            <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-3 sm:col-span-2 lg:col-span-1">
              {linkedin.url ? (
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl px-3 py-3.5 transition-all hover:-translate-y-0.5 hover:border-[#4C8DFF]/40 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF]"
                >
                  <LinkedinIcon className="h-4 w-4 shrink-0 text-[#4C8DFF]" />
                  <span className="text-sm font-semibold text-[#F5F7FA]">
                    LinkedIn
                  </span>
                </a>
              ) : (
                <div
                  title={linkedin.placeholderNote}
                  className="glass-panel flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl px-3 py-3.5 opacity-75"
                >
                  <LinkedinIcon className="h-4 w-4 shrink-0 text-[#4C8DFF]" />
                  <span className="text-sm font-semibold text-[#F5F7FA]">
                    LinkedIn
                  </span>
                </div>
              )}

              {github.url ? (
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl px-3 py-3.5 transition-all hover:-translate-y-0.5 hover:border-[#9270FF]/40 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF]"
                >
                  <GithubIcon className="h-4 w-4 shrink-0 text-[#9270FF]" />
                  <span className="text-sm font-semibold text-[#F5F7FA]">
                    GitHub
                  </span>
                </a>
              ) : (
                <div
                  title={github.placeholderNote}
                  className="glass-panel flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl px-3 py-3.5 opacity-75"
                >
                  <GithubIcon className="h-4 w-4 shrink-0 text-[#9270FF]" />
                  <span className="text-sm font-semibold text-[#F5F7FA]">
                    GitHub
                  </span>
                </div>
              )}

              {leetcode.url ? (
                <a
                  href={leetcode.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl px-3 py-3.5 transition-all hover:-translate-y-0.5 hover:border-[#4C8DFF]/40 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF]"
                >
                  <LeetcodeIcon className="h-4 w-4 shrink-0 text-[#4C8DFF]" />
                  <span className="text-sm font-semibold text-[#F5F7FA]">
                    LeetCode
                  </span>
                </a>
              ) : (
                <div
                  title={leetcode.placeholderNote}
                  className="glass-panel flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl px-3 py-3.5 opacity-75"
                >
                  <LeetcodeIcon className="h-4 w-4 shrink-0 text-[#4C8DFF]" />
                  <span className="text-sm font-semibold text-[#F5F7FA]">
                    LeetCode
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              <h3 className="text-lg font-semibold text-[#F5F7FA]">
                Send a Message
              </h3>
              <p className="mt-1 text-sm text-[#9CA8B8]">
                Reach out directly for software engineering opportunities,
                internships, or project collaborations.
              </p>

              {/* Honeypot anti-spam trap hidden from real visitors */}
              <input
                type="checkbox"
                name="botcheck"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#9CA8B8]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter / Hiring Manager"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#040917]/85 px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#9CA8B8]/50 focus:border-[#4C8DFF] focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#9CA8B8]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#040917]/85 px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#9CA8B8]/50 focus:border-[#4C8DFF] focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#9CA8B8]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the role or project..."
                  className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-[#040917]/85 px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#9CA8B8]/50 focus:border-[#4C8DFF] focus:outline-none"
                  required
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-300"
                >
                  {error}
                </p>
              )}

              {successMessage && !error && (
                <p
                  role="status"
                  className="mt-4 inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-300"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{successMessage}</span>
                </p>
              )}

              <div className="mt-6 flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#4C8DFF] px-6 py-2.5 text-sm font-semibold text-[#040917] shadow-[0_8px_24px_rgba(76,141,255,0.28)] transition-all hover:bg-[#669eff] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
