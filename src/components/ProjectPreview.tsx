"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Bot,
  CheckCircle2,
  FileSearch,
  FileText,
  MapPin,
  Newspaper,
  QrCode,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

type KnowledgeTab = "stream" | "rag" | "feeds";
type GrievanceTab = "collector" | "officer" | "citizen";
type CircleLendTab = "listing" | "handover";

function AiKnowledgePreview() {
  const [tab, setTab] = useState<KnowledgeTab>("stream");

  const tabs: { id: KnowledgeTab; label: string }[] = [
    { id: "stream", label: "AI Stream" },
    { id: "rag", label: "RAG Index" },
    { id: "feeds", label: "Live Feeds" },
  ];

  return (
    <div className="relative flex h-full min-h-[275px] flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#040917] p-4 shadow-inner">
      {/* Top Window Chrome + Interactive Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
        </div>

        <div
          className="flex items-center gap-1 rounded-lg border border-white/[0.07] bg-[#071127]/90 p-0.5"
          role="tablist"
          aria-label="AI Knowledge Worker preview views"
        >
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`rounded-md px-2 py-1 font-mono text-[10px] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#4C8DFF] ${
                tab === item.id
                  ? "bg-[#4C8DFF]/20 font-semibold text-[#F5F7FA]"
                  : "text-[#9CA8B8] hover:text-[#F5F7FA]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <span className="inline-flex items-center gap-1 rounded-full bg-[#4C8DFF]/15 px-2 py-0.5 text-[10px] font-medium text-[#4C8DFF]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#4C8DFF]" />
          Live
        </span>
      </div>

      {/* Interactive Workspace Body */}
      <AnimatePresence mode="wait">
        {tab === "stream" && (
          <motion.div
            key="stream"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="my-3 grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-12"
          >
            <div className="space-y-2 min-[380px]:col-span-5">
              <div className="rounded-lg border border-white/[0.07] bg-[#071127]/85 p-2.5">
                <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#4C8DFF]">
                  <FileSearch className="h-3 w-3" />
                  <span>RAG Index</span>
                </div>
                <div className="mt-2 space-y-1.5">
                  <div className="h-1.5 w-full rounded bg-white/15" />
                  <div className="h-1.5 w-4/5 rounded bg-white/10" />
                </div>
              </div>

              <div className="rounded-lg border border-white/[0.07] bg-[#071127]/85 p-2.5">
                <div className="flex items-center justify-between text-[10px] text-[#9CA8B8]">
                  <span className="inline-flex items-center gap-1">
                    <Activity className="h-3 w-3 text-[#9270FF]" />
                    Stocks
                  </span>
                  <span className="font-mono text-[#4C8DFF]">Live</span>
                </div>
                <div className="mt-2 flex items-end gap-1">
                  <span className="h-3 w-1.5 rounded-sm bg-[#4C8DFF]/40" />
                  <span className="h-5 w-1.5 animate-pulse rounded-sm bg-[#4C8DFF]/65" />
                  <span className="h-4 w-1.5 rounded-sm bg-[#9270FF]/60" />
                  <span className="h-6 w-1.5 animate-pulse rounded-sm bg-[#4C8DFF]" />
                  <span className="h-5 w-1.5 rounded-sm bg-[#9270FF]" />
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-white/[0.07] bg-[#071127]/95 p-3 min-[380px]:col-span-7">
              <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#F5F7FA]">
                <Bot className="h-3.5 w-3.5 text-[#4C8DFF]" />
                <span>AI Knowledge Stream</span>
              </div>
              <div className="my-2.5 space-y-2">
                <div className="ml-auto w-4/5 rounded-lg bg-[#4C8DFF]/20 px-2.5 py-1.5 text-[10px] text-[#F5F7FA]">
                  Summarize uploaded report &amp; news
                </div>
                <div className="w-11/12 rounded-lg border border-white/[0.06] bg-[#040917]/80 px-2.5 py-2 text-[10px] leading-relaxed text-[#9CA8B8]">
                  <span className="inline-flex items-center gap-1 text-[#9270FF]">
                    <Sparkles className="h-2.5 w-2.5 animate-pulse" />
                    Streaming response...
                  </span>
                  <div className="mt-1.5 space-y-1">
                    <div className="h-1.5 w-full rounded bg-white/15" />
                    <div className="h-1.5 w-3/4 rounded bg-white/10" />
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between rounded-md border border-white/[0.06] bg-[#040917] px-2 py-1 text-[10px] text-[#9CA8B8]">
                <span className="inline-flex items-center gap-1">
                  <Newspaper className="h-3 w-3 text-[#4C8DFF]" />
                  News + Web Search
                </span>
                <span className="font-mono text-[9px] text-[#4C8DFF]">SSE</span>
              </div>
            </div>
          </motion.div>
        )}

        {tab === "rag" && (
          <motion.div
            key="rag"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="my-3 space-y-2.5"
          >
            <div className="rounded-lg border border-[#4C8DFF]/25 bg-[#071127]/95 p-3">
              <div className="flex items-center justify-between text-[10px]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#F5F7FA]">
                  <FileSearch className="h-3.5 w-3.5 text-[#4C8DFF]" />
                  Uploaded Document Q&amp;A
                </span>
                <span className="font-mono text-[9px] text-[#4C8DFF]">
                  RAG Indexed
                </span>
              </div>
              <div className="mt-2.5 space-y-2">
                <div className="flex items-center justify-between rounded-md border border-white/[0.06] bg-[#040917] px-2.5 py-1.5 text-[10px]">
                  <span className="text-[#F5F7FA]">Architecture_Notes.pdf</span>
                  <span className="font-mono text-[9px] text-emerald-300">
                    Ready
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-md border border-white/[0.06] bg-[#040917] px-2.5 py-1.5 text-[10px]">
                  <span className="text-[#F5F7FA]">Research_Brief.docx</span>
                  <span className="font-mono text-[9px] text-[#9270FF]">
                    Matched
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {tab === "feeds" && (
          <motion.div
            key="feeds"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="my-3 grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2"
          >
            <div className="rounded-lg border border-white/[0.07] bg-[#071127]/95 p-3">
              <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#4C8DFF]">
                <Newspaper className="h-3.5 w-3.5" />
                <span>Live News Feed</span>
              </div>
              <div className="mt-2.5 space-y-1.5">
                <div className="h-1.5 w-full rounded bg-white/20" />
                <div className="h-1.5 w-5/6 rounded bg-white/10" />
                <div className="h-1.5 w-2/3 rounded bg-white/10" />
              </div>
            </div>
            <div className="rounded-lg border border-white/[0.07] bg-[#071127]/95 p-3">
              <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#9270FF]">
                <Activity className="h-3.5 w-3.5" />
                <span>Stock Tracker</span>
              </div>
              <div className="mt-3 flex h-12 items-end gap-1.5">
                <span className="h-4 w-2 rounded-sm bg-[#4C8DFF]/45" />
                <span className="h-7 w-2 rounded-sm bg-[#4C8DFF]/70" />
                <span className="h-5 w-2 rounded-sm bg-[#9270FF]/65" />
                <span className="h-10 w-2 rounded-sm bg-[#4C8DFF]" />
                <span className="h-8 w-2 rounded-sm bg-[#9270FF]" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Status */}
      <div className="flex items-center justify-between text-[10px] text-[#9CA8B8]">
        <span>PostgreSQL · Docker</span>
        <span className="font-mono text-[#4C8DFF]">REST API Secured</span>
      </div>
    </div>
  );
}

function AiGrievancePreview() {
  const [role, setRole] = useState<GrievanceTab>("collector");

  const roles: { id: GrievanceTab; label: string }[] = [
    { id: "collector", label: "Collector" },
    { id: "officer", label: "Officer" },
    { id: "citizen", label: "Citizen" },
  ];

  return (
    <div className="relative flex h-full min-h-[275px] flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#040917] p-4 shadow-inner">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-2.5">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-[#4C8DFF]" />
          <span className="font-mono text-[10px] text-[#F5F7FA]">
            civic-portal · rbac
          </span>
        </div>

        <div
          className="flex items-center gap-1 rounded-lg border border-white/[0.07] bg-[#071127]/90 p-0.5"
          role="tablist"
          aria-label="AI Grievance System role views"
        >
          {roles.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={role === item.id}
              onClick={() => setRole(item.id)}
              className={`rounded-md px-2 py-1 font-mono text-[10px] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#4C8DFF] ${
                role === item.id
                  ? "bg-[#9270FF]/25 font-semibold text-[#F5F7FA]"
                  : "text-[#9CA8B8] hover:text-[#F5F7FA]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {role === "collector" && (
          <motion.div
            key="collector"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="my-3 grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-12"
          >
            {/* GPS Map Element with Live Ping */}
            <div className="relative overflow-hidden rounded-lg border border-white/[0.07] bg-[#071127]/95 p-2.5 min-[380px]:col-span-6">
              <div className="flex items-center justify-between text-[10px] text-[#9CA8B8]">
                <span>Live GPS Map</span>
                <MapPin className="h-3 w-3 text-[#4C8DFF]" />
              </div>
              <div className="relative mt-2 h-24 rounded border border-white/[0.05] bg-[#040917]/90 p-2">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(76,141,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(76,141,255,0.08)_1px,transparent_1px)] bg-[size:16px_16px]" />
                <span className="absolute top-4 left-5 flex h-3 w-3 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4C8DFF] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4C8DFF]" />
                </span>
                <span className="absolute right-6 bottom-5 h-2.5 w-2.5 rounded-full bg-[#9270FF] shadow-[0_0_10px_#9270FF]" />
                <span className="absolute bottom-3 left-10 h-2 w-2 rounded-full bg-emerald-400" />
              </div>
            </div>

            <div className="flex flex-col justify-between space-y-2 min-[380px]:col-span-6">
              <div className="rounded-lg border border-white/[0.07] bg-[#071127]/95 p-2.5">
                <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#9270FF]">
                  <Sparkles className="h-3 w-3" />
                  <span>Gemini AI Triage</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1">
                  <span className="rounded bg-[#4C8DFF]/15 px-1.5 py-0.5 text-[9px] text-[#4C8DFF]">
                    High Priority
                  </span>
                  <span className="rounded bg-white/[0.07] px-1.5 py-0.5 text-[9px] text-[#9CA8B8]">
                    Dept Routed
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-white/[0.07] bg-[#071127]/95 p-2.5">
                <div className="flex items-center justify-between text-[10px] text-[#F5F7FA]">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                    Before / After
                  </span>
                  <FileText className="h-3 w-3 text-[#9CA8B8]" />
                </div>
                <p className="mt-1 text-[9px] text-[#9CA8B8]">
                  Photo proof &amp; PDF export ready
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {role === "officer" && (
          <motion.div
            key="officer"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="my-3 rounded-lg border border-white/[0.07] bg-[#071127]/95 p-3"
          >
            <div className="flex items-center justify-between text-[10px]">
              <span className="font-medium text-[#F5F7FA]">
                Field Officer Task Queue
              </span>
              <span className="rounded bg-[#4C8DFF]/15 px-1.5 py-0.5 font-mono text-[9px] text-[#4C8DFF]">
                Department Assigned
              </span>
            </div>
            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between rounded-md border border-white/[0.06] bg-[#040917] px-2.5 py-2 text-[10px]">
                <span className="text-[#9CA8B8]">Duplicate Check</span>
                <span className="text-emerald-300">Verified Unique</span>
              </div>
              <div className="flex items-center justify-between rounded-md border border-white/[0.06] bg-[#040917] px-2.5 py-2 text-[10px]">
                <span className="text-[#9CA8B8]">Resolution Proof</span>
                <span className="text-[#4C8DFF]">After Photo Ready</span>
              </div>
            </div>
          </motion.div>
        )}

        {role === "citizen" && (
          <motion.div
            key="citizen"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="my-3 rounded-lg border border-white/[0.07] bg-[#071127]/95 p-3"
          >
            <div className="flex items-center justify-between text-[10px]">
              <span className="font-medium text-[#F5F7FA]">
                Citizen Submission Status
              </span>
              <span className="inline-flex items-center gap-1 text-[9px] text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                Live Updates
              </span>
            </div>
            <div className="mt-3 space-y-2">
              <div className="rounded-md border border-white/[0.06] bg-[#040917] px-2.5 py-2 text-[10px] text-[#9CA8B8]">
                Text + Photo analyzed by Gemini AI &amp; routed automatically
              </div>
              <div className="flex items-center justify-between text-[9px] text-[#9CA8B8]">
                <span>In-App Notifications</span>
                <span className="font-mono text-[#4C8DFF]">PDF Receipt</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between text-[10px] text-[#9CA8B8]">
        <span>JWT · BCrypt · Supabase RLS</span>
        <span className="font-mono text-[#4C8DFF]">5 Departments</span>
      </div>
    </div>
  );
}

function CircleLendPreview() {
  const [view, setView] = useState<CircleLendTab>("listing");

  return (
    <div className="relative flex h-full min-h-[275px] flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#040917] p-4 shadow-inner">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-2.5">
        <span className="font-mono text-[10px] text-[#F5F7FA]">
          circlelend · neighborhood
        </span>

        <div
          className="flex items-center gap-1 rounded-lg border border-white/[0.07] bg-[#071127]/90 p-0.5"
          role="tablist"
          aria-label="CircleLend preview views"
        >
          <button
            type="button"
            role="tab"
            aria-selected={view === "listing"}
            onClick={() => setView("listing")}
            className={`rounded-md px-2 py-1 font-mono text-[10px] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#4C8DFF] ${
              view === "listing"
                ? "bg-[#4C8DFF]/20 font-semibold text-[#F5F7FA]"
                : "text-[#9CA8B8] hover:text-[#F5F7FA]"
            }`}
          >
            Listing
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "handover"}
            onClick={() => setView("handover")}
            className={`rounded-md px-2 py-1 font-mono text-[10px] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#4C8DFF] ${
              view === "handover"
                ? "bg-[#9270FF]/25 font-semibold text-[#F5F7FA]"
                : "text-[#9CA8B8] hover:text-[#F5F7FA]"
            }`}
          >
            PIN + QR
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === "listing" ? (
          <motion.div
            key="listing"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="my-3 grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-12"
          >
            <div className="flex flex-col justify-between rounded-lg border border-white/[0.07] bg-[#071127]/95 p-3 min-[380px]:col-span-7">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#F5F7FA]">
                  Community Item
                </span>
                <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[9px] font-medium text-emerald-300">
                  Dates Clear
                </span>
              </div>
              <div className="my-2.5 flex h-16 items-end justify-between rounded-md border border-white/[0.06] bg-gradient-to-br from-[#4C8DFF]/15 to-[#9270FF]/15 p-2">
                <span className="text-[9px] text-[#9CA8B8]">
                  Condition Snapshot
                </span>
                <span className="h-2 w-2 rounded-full bg-[#4C8DFF]" />
              </div>
              <div className="flex items-center justify-between text-[9px] text-[#9CA8B8]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-2.5 w-2.5 text-[#4C8DFF]" />
                  Radius Filter
                </span>
                <span className="font-mono text-[#F5F7FA]">PDF Receipt</span>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-white/[0.07] bg-[#071127]/95 p-3 min-[380px]:col-span-5">
              <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#9270FF]">
                <QrCode className="h-3.5 w-3.5" />
                <span>Handover</span>
              </div>
              <div className="relative my-2 flex flex-col items-center justify-center overflow-hidden rounded-md border border-dashed border-white/15 bg-[#040917] py-2.5">
                <span
                  aria-hidden="true"
                  className="animate-scan-sweep pointer-events-none absolute inset-x-1 top-0 h-px bg-gradient-to-r from-transparent via-[#4C8DFF] to-transparent"
                />
                <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#4C8DFF]">
                  6-DIGIT
                </span>
                <span className="mt-0.5 text-[9px] text-[#9CA8B8]">
                  PIN + QR Verified
                </span>
              </div>
              <div className="text-center text-[9px] text-[#9CA8B8]">
                JWT Secured API
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="handover"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="my-3 rounded-lg border border-[#9270FF]/25 bg-[#071127]/95 p-3"
          >
            <div className="flex items-center justify-between text-[10px]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#F5F7FA]">
                <QrCode className="h-3.5 w-3.5 text-[#9270FF]" />
                In-Person Handover Verification
              </span>
              <span className="font-mono text-[9px] text-[#4C8DFF]">
                Deposit Safe
              </span>
            </div>
            <div className="relative mt-2.5 flex items-center justify-between overflow-hidden rounded-md border border-dashed border-white/15 bg-[#040917] px-3 py-3">
              <span
                aria-hidden="true"
                className="animate-scan-sweep pointer-events-none absolute inset-x-2 top-0 h-px bg-gradient-to-r from-transparent via-[#9270FF] to-transparent"
              />
              <div>
                <p className="font-mono text-xs font-semibold text-[#4C8DFF]">
                  6-Digit PIN + QR
                </p>
                <p className="mt-0.5 text-[9px] text-[#9CA8B8]">
                  Before &amp; after camera condition snapshots
                </p>
              </div>
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between text-[10px] text-[#9CA8B8]">
        <span>Date-Conflict Guard</span>
        <span className="font-mono text-[#9270FF]">Peer-to-Peer</span>
      </div>
    </div>
  );
}

export default function ProjectPreview({
  type,
}: {
  type: ProjectItem["previewType"];
}) {
  if (type === "ai-knowledge") return <AiKnowledgePreview />;
  if (type === "ai-grievance") return <AiGrievancePreview />;
  return <CircleLendPreview />;
}
