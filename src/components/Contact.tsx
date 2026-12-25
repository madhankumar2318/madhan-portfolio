"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Phone,
  Send,
} from "lucide-react";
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
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopy = async (field: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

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
          className="mx-auto max-w-2xl text-center"
        >
          <SectionHeader
            eyebrow="Get In Touch"
            title="Have an idea? Let's build something meaningful."
            accent="violet"
            centered
          />

          {/* Compact Inline Direct Contact Pills with 1-Click Copy */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <div className="glass-panel inline-flex items-center overflow-hidden rounded-full transition-colors hover:border-[#4C8DFF]/40">
              <a
                href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                className="inline-flex min-h-[40px] items-center gap-2 py-2 pl-4 pr-2.5 text-xs font-medium text-[#F5F7FA] transition-colors hover:text-[#4C8DFF] sm:text-sm"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#4C8DFF]" aria-hidden="true" />
                <span>{PORTFOLIO_DATA.personal.email}</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy("email", PORTFOLIO_DATA.personal.email)}
                aria-label="Copy email address"
                title="Copy email"
                className="mr-1.5 inline-flex h-7 items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 font-mono text-[10px] text-[#9CA8B8] transition-colors hover:border-[#4C8DFF]/50 hover:text-[#F5F7FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF]"
              >
                {copiedField === "email" ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <Copy className="h-3 w-3" aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="glass-panel inline-flex items-center overflow-hidden rounded-full transition-colors hover:border-[#9270FF]/40">
              <a
                href={PORTFOLIO_DATA.personal.phoneHref}
                className="inline-flex min-h-[40px] items-center gap-2 py-2 pl-4 pr-2.5 text-xs font-medium text-[#F5F7FA] transition-colors hover:text-[#9270FF] sm:text-sm"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#9270FF]" aria-hidden="true" />
                <span>{PORTFOLIO_DATA.personal.phone}</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy("phone", PORTFOLIO_DATA.personal.phone)}
                aria-label="Copy phone number"
                title="Copy phone number"
                className="mr-1.5 inline-flex h-7 items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 font-mono text-[10px] text-[#9CA8B8] transition-colors hover:border-[#9270FF]/50 hover:text-[#F5F7FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C8DFF]"
              >
                {copiedField === "phone" ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <Copy className="h-3 w-3" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Centered Single Contact Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mx-auto mt-8 max-w-2xl"
        >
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
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#040917]/85 px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#9CA8B8]/65 focus:border-[#4C8DFF] focus:outline-none"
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
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#040917]/85 px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#9CA8B8]/65 focus:border-[#4C8DFF] focus:outline-none"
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
                  className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-[#040917]/85 px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#9CA8B8]/65 focus:border-[#4C8DFF] focus:outline-none"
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
        </motion.div>
      </div>
    </section>
  );
}
