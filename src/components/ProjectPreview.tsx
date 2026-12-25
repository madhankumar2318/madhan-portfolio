"use client";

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

const LAYER_MID =
  "transition-all duration-300 ease-out motion-reduce:transition-none md:group-hover/tilt:[transform:translateZ(26px)] md:group-hover/tilt:shadow-[0_14px_30px_rgba(2,6,18,0.65)] md:group-hover/tilt:border-[#4C8DFF]/25";

const LAYER_TOP =
  "transition-all duration-300 ease-out motion-reduce:transition-none md:group-hover/tilt:[transform:translateZ(38px)] md:group-hover/tilt:shadow-[0_18px_36px_rgba(2,6,18,0.75)]";

export default function ProjectPreview({
  type,
}: {
  type: ProjectItem["previewType"];
}) {
  if (type === "ai-knowledge") {
    return (
      <div className="relative flex h-full min-h-[260px] flex-col justify-between rounded-xl border border-white/10 bg-[#040917] p-4 shadow-inner [transform-style:preserve-3d] transition-all duration-300 ease-out motion-reduce:transition-none md:group-hover/tilt:[transform:translateZ(16px)] md:group-hover/tilt:shadow-[0_24px_48px_rgba(2,6,18,0.75)]">
        {/* Top Window Chrome */}
        <div className="flex items-center justify-between border-b border-white/[0.07] pb-2.5 [transform-style:preserve-3d]">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </div>
          <span className="font-mono text-[10px] text-[#9CA8B8]">
            workspace · rag-stream
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full bg-[#4C8DFF]/15 px-2 py-0.5 text-[10px] font-medium text-[#4C8DFF] ${LAYER_TOP}`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#4C8DFF]" />
            Live
          </span>
        </div>

        {/* Workspace Grid */}
        <div className="my-3 grid grid-cols-1 gap-2.5 [transform-style:preserve-3d] min-[380px]:grid-cols-12">
          {/* Left RAG & Live Feeds */}
          <div className="space-y-2 [transform-style:preserve-3d] min-[380px]:col-span-5">
            <div
              className={`rounded-lg border border-white/[0.07] bg-[#071127]/85 p-2.5 ${LAYER_MID}`}
            >
              <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#4C8DFF]">
                <FileSearch className="h-3 w-3" />
                <span>RAG Index</span>
              </div>
              <div className="mt-2 space-y-1.5">
                <div className="h-1.5 w-full rounded bg-white/15" />
                <div className="h-1.5 w-4/5 rounded bg-white/10" />
              </div>
            </div>

            <div
              className={`rounded-lg border border-white/[0.07] bg-[#071127]/85 p-2.5 ${LAYER_MID}`}
            >
              <div className="flex items-center justify-between text-[10px] text-[#9CA8B8]">
                <span className="inline-flex items-center gap-1">
                  <Activity className="h-3 w-3 text-[#9270FF]" />
                  Stocks
                </span>
                <span className="font-mono text-[#4C8DFF]">Live</span>
              </div>
              <div className="mt-2 flex items-end gap-1">
                <span className="h-3 w-1.5 rounded-sm bg-[#4C8DFF]/40" />
                <span className="h-5 w-1.5 rounded-sm bg-[#4C8DFF]/60" />
                <span className="h-4 w-1.5 rounded-sm bg-[#9270FF]/60" />
                <span className="h-6 w-1.5 rounded-sm bg-[#4C8DFF]" />
                <span className="h-5 w-1.5 rounded-sm bg-[#9270FF]" />
              </div>
            </div>
          </div>

          {/* Right Streaming AI Chat */}
          <div
            className={`flex flex-col justify-between rounded-lg border border-white/[0.07] bg-[#071127]/95 p-3 [transform-style:preserve-3d] min-[380px]:col-span-7 ${LAYER_MID}`}
          >
            <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#F5F7FA]">
              <Bot className="h-3.5 w-3.5 text-[#4C8DFF]" />
              <span>AI Knowledge Stream</span>
            </div>
            <div className="my-2.5 space-y-2 [transform-style:preserve-3d]">
              <div
                className={`ml-auto w-4/5 rounded-lg bg-[#4C8DFF]/20 px-2.5 py-1.5 text-[10px] text-[#F5F7FA] ${LAYER_TOP}`}
              >
                Summarize Q3 report &amp; market news
              </div>
              <div className="w-11/12 rounded-lg border border-white/[0.06] bg-[#040917]/80 px-2.5 py-2 text-[10px] leading-relaxed text-[#9CA8B8]">
                <span className="inline-flex items-center gap-1 text-[#9270FF]">
                  <Sparkles className="h-2.5 w-2.5" /> Synthesizing 3 sources...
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
        </div>

        {/* Bottom Status */}
        <div className="flex items-center justify-between text-[10px] text-[#9CA8B8]">
          <span>PostgreSQL · Docker</span>
          <span className="font-mono text-[#4C8DFF]">REST API Secured</span>
        </div>
      </div>
    );
  }

  if (type === "ai-grievance") {
    return (
      <div className="relative flex h-full min-h-[260px] flex-col justify-between rounded-xl border border-white/10 bg-[#040917] p-4 shadow-inner [transform-style:preserve-3d] transition-all duration-300 ease-out motion-reduce:transition-none md:group-hover/tilt:[transform:translateZ(16px)] md:group-hover/tilt:shadow-[0_24px_48px_rgba(2,6,18,0.75)]">
        <div className="flex items-center justify-between border-b border-white/[0.07] pb-2.5 [transform-style:preserve-3d]">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#4C8DFF]" />
            <span className="font-mono text-[10px] text-[#F5F7FA]">
              civic-portal · rbac
            </span>
          </div>
          <span
            className={`rounded-full border border-[#9270FF]/35 bg-[#9270FF]/15 px-2 py-0.5 text-[10px] font-medium text-[#F5F7FA] ${LAYER_TOP}`}
          >
            Collector View
          </span>
        </div>

        <div className="my-3 grid grid-cols-1 gap-2.5 [transform-style:preserve-3d] min-[380px]:grid-cols-12">
          {/* GPS Map Element */}
          <div
            className={`relative rounded-lg border border-white/[0.07] bg-[#071127]/95 p-2.5 [transform-style:preserve-3d] min-[380px]:col-span-6 ${LAYER_MID}`}
          >
            <div className="flex items-center justify-between text-[10px] text-[#9CA8B8]">
              <span>Live GPS Map</span>
              <MapPin className="h-3 w-3 text-[#4C8DFF]" />
            </div>
            {/* Subtle Map Grid */}
            <div className="relative mt-2 h-24 rounded border border-white/[0.05] bg-[#040917]/90 p-2 [transform-style:preserve-3d]">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(76,141,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(76,141,255,0.08)_1px,transparent_1px)] bg-[size:16px_16px]" />
              <span
                className={`absolute top-4 left-5 h-2.5 w-2.5 rounded-full bg-[#4C8DFF] shadow-[0_0_10px_#4C8DFF] ${LAYER_TOP}`}
              />
              <span
                className={`absolute right-6 bottom-5 h-2.5 w-2.5 rounded-full bg-[#9270FF] shadow-[0_0_10px_#9270FF] ${LAYER_TOP}`}
              />
              <span
                className={`absolute bottom-3 left-10 h-2 w-2 rounded-full bg-emerald-400 ${LAYER_TOP}`}
              />
            </div>
          </div>

          {/* Gemini AI Triage & Routing */}
          <div className="flex flex-col justify-between space-y-2 [transform-style:preserve-3d] min-[380px]:col-span-6">
            <div
              className={`rounded-lg border border-white/[0.07] bg-[#071127]/95 p-2.5 ${LAYER_TOP}`}
            >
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

            <div
              className={`rounded-lg border border-white/[0.07] bg-[#071127]/95 p-2.5 ${LAYER_MID}`}
            >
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
        </div>

        <div className="flex items-center justify-between text-[10px] text-[#9CA8B8]">
          <span>JWT · BCrypt · Supabase RLS</span>
          <span className="font-mono text-[#4C8DFF]">5 Departments</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full min-h-[260px] flex-col justify-between rounded-xl border border-white/10 bg-[#040917] p-4 shadow-inner [transform-style:preserve-3d] transition-all duration-300 ease-out motion-reduce:transition-none md:group-hover/tilt:[transform:translateZ(16px)] md:group-hover/tilt:shadow-[0_24px_48px_rgba(2,6,18,0.75)]">
      <div className="flex items-center justify-between border-b border-white/[0.07] pb-2.5 [transform-style:preserve-3d]">
        <span className="font-mono text-[10px] text-[#F5F7FA]">
          circlelend · neighborhood
        </span>
        <span
          className={`inline-flex items-center gap-1 rounded-full bg-[#4C8DFF]/15 px-2 py-0.5 text-[10px] text-[#4C8DFF] ${LAYER_TOP}`}
        >
          <MapPin className="h-2.5 w-2.5" />
          Radius Filter
        </span>
      </div>

      <div className="my-3 grid grid-cols-1 gap-2.5 [transform-style:preserve-3d] min-[380px]:grid-cols-12">
        {/* Item Listing Card */}
        <div
          className={`flex flex-col justify-between rounded-lg border border-white/[0.07] bg-[#071127]/95 p-3 min-[380px]:col-span-7 ${LAYER_MID}`}
        >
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
            <span>Deposit Protected</span>
            <span className="font-mono text-[#F5F7FA]">PDF Receipt</span>
          </div>
        </div>

        {/* PIN + QR Handover */}
        <div
          className={`flex flex-col justify-between rounded-lg border border-white/[0.07] bg-[#071127]/95 p-3 [transform-style:preserve-3d] min-[380px]:col-span-5 ${LAYER_MID}`}
        >
          <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#9270FF]">
            <QrCode className="h-3.5 w-3.5" />
            <span>Handover</span>
          </div>
          <div
            className={`my-2 flex flex-col items-center justify-center rounded-md border border-dashed border-white/15 bg-[#040917] py-2.5 ${LAYER_TOP}`}
          >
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
      </div>

      <div className="flex items-center justify-between text-[10px] text-[#9CA8B8]">
        <span>Date-Conflict Guard</span>
        <span className="font-mono text-[#9270FF]">Peer-to-Peer</span>
      </div>
    </div>
  );
}
