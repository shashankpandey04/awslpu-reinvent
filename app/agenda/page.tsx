"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  Info,
  MapPin,
  Sparkles,
} from "lucide-react";

type AgendaTab = "all" | "day1" | "day2" | "rooms" | "day3";

interface AgendaRow {
  time: string;
  programme: string;
  notes?: string;
  isBreak?: boolean;
  isHighlight?: boolean;
}

const DAY1_ROWS: AgendaRow[] = [
  {
    time: "9:00–10:00 AM",
    programme: "Registration & AWS Student Builder Group at LPU Introduction",
    notes: "Ashish (AWS Leader)",
  },
  {
    time: "10:00–10:30 AM",
    programme: "AWS Introductory Session",
    notes: "Welcome & Felicitation",
  },
  {
    time: "10:30–11:00 AM",
    programme: "Opening Keynote Session",
    notes: "Abhishek",
  },
  {
    time: "11:00–11:30 AM",
    programme: "Opening Keynote Session",
    notes: "Srivathsan",
  },
  {
    time: "11:30 AM–12:00 PM",
    programme: "Speaker Session",
    notes: "Shrishti",
  },
  {
    time: "12:00–12:30 PM",
    programme: "Speaker Session",
    notes: "Karan Vichare",
  },
  {
    time: "12:30–1:00 PM",
    programme: "Speaker Session",
    notes: "Anubhav",
  },
  {
    time: "1:00–2:00 PM",
    programme: "Lunch Break",
    isBreak: true,
  },
  {
    time: "2:00–5:00 PM",
    programme: "Parallel Technical Workshops: Intro & Set-up",
    notes: "See Room Allocation below",
    isHighlight: true,
  },
];

const DAY2_ROWS: AgendaRow[] = [
  {
    time: "9:00–10:00 AM",
    programme: "Registration & Event Introduction",
    notes: "Organising Team",
  },
  {
    time: "10:00 AM–1:00 PM",
    programme: "Parallel Technical Workshops & Project Buildathon",
    notes: "See Room Allocation below",
    isHighlight: true,
  },
  {
    time: "1:00–2:00 PM",
    programme: "Break",
    isBreak: true,
  },
  {
    time: "2:00–5:00 PM",
    programme:
      "Build Challenge / Quiz / Q&A / Project Development & Submission Window",
    notes: "Felicitation by Organising Team • Top 30 to be selected",
  },
];

const ROOM_ALLOCATIONS = [
  {
    room: "34-111",
    dec02Title: "AWS Step Functions",
    dec02Speaker: "Abhishek",
    dec03Title: "AWS Step Functions",
    dec03Speaker: "Abhishek",
  },
  {
    room: "34-213",
    dec02Title: "Kiro Core",
    dec02Speaker: "Shrishti",
    dec03Title: "Kiro Core",
    dec03Speaker: "Shrishti",
  },
  {
    room: "34-413",
    dec02Title: "Data Engineering & Analytics",
    dec02Speaker: "Karan Vichare",
    dec03Title: "Data Engineering & Analytics",
    dec03Speaker: "Karan Vichare",
  },
  {
    room: "25-502",
    dec02Title: "Building AI Agents with Strands SDK",
    dec02Speaker: "Anurag Pandey & Anubhav",
    dec03Title: "Kiro Express",
    dec03Speaker: "Amandeep Singh",
  },
  {
    room: "25-302",
    dec02Title: "Cloud-Native Engineering & DevOps",
    dec02Speaker: "Srivathsan",
    dec03Title: "Cloud-Native Engineering & DevOps",
    dec03Speaker: "Srivathsan",
  },
];

const DAY3_ROWS: AgendaRow[] = [
  {
    time: "9:00–9:30 AM",
    programme: "Registration & Event Introduction",
    notes: "Organising Team",
  },
  {
    time: "9:30–10:00 AM",
    programme: "Speaker Session",
    notes: "Anurag Pandey",
  },
  {
    time: "10:00–10:30 AM",
    programme: "Speaker Session",
    notes: "Shailja Mishra",
  },
  {
    time: "10:30–11:00 AM",
    programme: "Tea & Networking Break",
    isBreak: true,
  },
  {
    time: "11:00–11:30 AM",
    programme: "Speaker Session",
    notes: "Hina Arora",
  },
  {
    time: "11:30 AM–12:00 PM",
    programme: "Speaker Session",
    notes: "Hemant Pandey",
  },
  {
    time: "12:00–12:30 PM",
    programme: "Speaker Session",
    notes: "Harshit Jain",
  },
  {
    time: "12:30–1:00 PM",
    programme: "Speaker Session",
    notes: "Akshita Kejriwal",
  },
  {
    time: "1:00–2:00 PM",
    programme: "Lunch Break",
    isBreak: true,
  },
  {
    time: "2:00–3:00 PM",
    programme: "Official AWS re:Invent Highlights & Key Announcements",
    notes: "Amandeep Sir",
    isHighlight: true,
  },
  {
    time: "3:00–4:00 PM",
    programme: "Panel Discussion & Student Q&A",
    notes: "Moderated Q&A with Guest Panel",
  },
  {
    time: "4:00–5:00 PM",
    programme: "Event Wrap-Up & Goodies Distribution",
    notes: "Organising Team",
    isHighlight: true,
  },
];

function AgendaTable({ rows }: { rows: AgendaRow[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/12 bg-white/[0.02]">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-white/12 bg-white/[0.04] text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50">
              <th className="w-[24%] px-5 py-3.5">Time</th>
              <th className="w-[46%] px-5 py-3.5">Programme</th>
              <th className="w-[30%] px-5 py-3.5">Speaker / Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.07] text-sm">
            {rows.map((row, idx) =>
              row.isBreak ? (
                <tr key={idx} className="bg-white/[0.025]">
                  <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs text-white/45">
                    {row.time}
                  </td>
                  <td
                    colSpan={2}
                    className="px-5 py-3.5 text-xs italic tracking-wide text-white/45"
                  >
                    {row.programme}
                  </td>
                </tr>
              ) : (
                <tr
                  key={idx}
                  className="transition-colors hover:bg-white/[0.03]"
                >
                  <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-medium text-[#e7a9ff]">
                    {row.time}
                  </td>
                  <td
                    className={`px-5 py-4 ${
                      row.isHighlight
                        ? "font-semibold text-white"
                        : "text-white/90"
                    }`}
                  >
                    {row.programme}
                  </td>
                  <td className="px-5 py-4 text-xs text-white/60 sm:text-sm">
                    {row.notes || "—"}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function AgendaPage() {
  const [activeTab, setActiveTab] = useState<AgendaTab>("all");

  const tabs: { id: AgendaTab; label: string }[] = [
    { id: "all", label: "Full Agenda" },
    { id: "day1", label: "Day 1 · 02 Dec" },
    { id: "day2", label: "Day 2 · 03 Dec" },
    { id: "rooms", label: "Workshop Rooms" },
    { id: "day3", label: "Day 3 · 04 Dec" },
  ];

  return (
    <main className="min-h-screen bg-[#050505] pt-28 pb-24 text-white sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* Hero */}
        <div className="border-b border-white/15 pb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FF00D4]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>AWS Student Builder Group · LPU</span>
          </div>

          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h1 className="text-4xl font-light tracking-[-0.05em] sm:text-6xl lg:text-7xl">
              Event <span className="text-[#FF00D4]">Agenda.</span>
            </h1>

            <p className="max-w-lg text-sm leading-7 text-white/60 sm:text-base">
              Welcome to the <strong>AWS re:Invent Watch &amp; Build Party 2026</strong> at Lovely Professional University. Explore the complete three-day schedule of keynotes, parallel hands-on workshops, the Project Buildathon, and workshop room allocations.
            </p>
          </div>

          {/* Overview Strip */}
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="flex items-center gap-3.5 rounded-2xl border border-white/12 bg-white/[0.03] px-5 py-4">
              <CalendarDays className="h-5 w-5 shrink-0 text-[#FF00D4]" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">
                  Dates
                </p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  02–04 December 2026
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl border border-white/12 bg-white/[0.03] px-5 py-4">
              <Clock className="h-5 w-5 shrink-0 text-[#FF00D4]" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">
                  Reporting Time
                </p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  9:00 AM Daily
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl border border-white/12 bg-white/[0.03] px-5 py-4">
              <MapPin className="h-5 w-5 shrink-0 text-[#FF00D4]" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">
                  Venue
                </p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  Lovely Professional University, Jalandhar
                </p>
              </div>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-all ${
                    active
                      ? "border-[#FF00D4] bg-[#FF00D4]/15 text-white"
                      : "border-white/15 bg-white/[0.03] text-white/60 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Agenda Sections */}
        <div className="mt-12 space-y-14">
          {(activeTab === "all" || activeTab === "day1") && (
            <section>
              <div className="mb-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#FF00D4]/40 bg-[#FF00D4]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f4c4ff]">
                    Day 1 · 02 December 2026
                  </span>
                  <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.15em] text-white/65">
                    Track: Opening &amp; Keynotes
                  </span>
                </div>
                <h2 className="mt-3 text-2xl font-light tracking-tight text-white sm:text-3xl">
                  Day 1 Kickoff: Welcome, Opening Keynotes &amp; Speaker Sessions
                </h2>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-white/60">
                  Kick off the event with attendee registration, an introduction to the AWS Student Builder Group at LPU, and the official welcome and felicitation. The morning track brings everyone together on the main stage for opening keynotes and back-to-back speaker sessions before heading into the afternoon&apos;s parallel hands-on workshops.
                </p>
              </div>
              <AgendaTable rows={DAY1_ROWS} />
            </section>
          )}

          {(activeTab === "all" || activeTab === "day2") && (
            <section>
              <div className="mb-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-sky-400/40 bg-sky-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-sky-300">
                    Day 2 · 03 December 2026
                  </span>
                  <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.15em] text-white/65">
                    Track: Hands-On &amp; Buildathon
                  </span>
                </div>
                <h2 className="mt-3 text-2xl font-light tracking-tight text-white sm:text-3xl">
                  Parallel Workshops, Project Buildathon &amp; Build Challenge
                </h2>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-white/60">
                  Dive into deep-dive parallel technical workshops in the morning and transition directly into the Project Buildathon. The afternoon features the build challenge, quizzes, Q&amp;A, project submissions, and selection of the Top 30 participants.
                </p>
              </div>
              <AgendaTable rows={DAY2_ROWS} />
            </section>
          )}

          {(activeTab === "all" || activeTab === "rooms") && (
            <section>
              <div className="mb-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-purple-400/40 bg-purple-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-purple-300">
                    Room Allocation
                  </span>
                </div>
                <h2 className="mt-3 text-2xl font-light tracking-tight text-white sm:text-3xl">
                  Parallel Workshop Room Allocation
                </h2>
                <p className="mt-2 text-sm text-white/60">
                  Applies to Day 1 afternoon (2:00–5:00 PM) and Day 2 morning (10:00 AM–1:00 PM).
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-white/12 bg-white/[0.02]">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="border-b border-white/12 bg-white/[0.05] text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55">
                        <th className="w-[18%] px-5 py-3.5">Room</th>
                        <th className="w-[41%] px-5 py-3.5">02 Dec (2:00–5:00 PM)</th>
                        <th className="w-[41%] px-5 py-3.5">03 Dec (10:00 AM–1:00 PM)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.07] text-sm">
                      {ROOM_ALLOCATIONS.map((item) => (
                        <tr
                          key={item.room}
                          className="transition-colors hover:bg-white/[0.03]"
                        >
                          <td className="px-5 py-4 font-mono text-sm font-bold text-[#FF00D4]">
                            {item.room}
                          </td>
                          <td className="px-5 py-4">
                            <p className="font-medium text-white">{item.dec02Title}</p>
                            <p className="mt-0.5 text-xs text-white/55">{item.dec02Speaker}</p>
                          </td>
                          <td className="px-5 py-4">
                            <p className="font-medium text-white">{item.dec03Title}</p>
                            <p className="mt-0.5 text-xs text-white/55">{item.dec03Speaker}</p>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {(activeTab === "all" || activeTab === "day3") && (
            <section>
              <div className="mb-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
                    Day 3 · 04 December 2026
                  </span>
                  <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.15em] text-white/65">
                    Track: Speaker Sessions &amp; Closing Panel
                  </span>
                </div>
                <h2 className="mt-3 text-2xl font-light tracking-tight text-white sm:text-3xl">
                  Day 3 Speaker Series, AWS re:Invent Highlights &amp; Wrap-Up
                </h2>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-white/60">
                  Begin the final day with six back-to-back speaker sessions focused on practical cloud perspectives and engineering takeaways. In the afternoon, dive into official AWS re:Invent highlights and key announcements with Amandeep Sir, followed by a moderated guest panel Q&amp;A and goodies distribution.
                </p>
              </div>
              <AgendaTable rows={DAY3_ROWS} />
            </section>
          )}

          {/* Quick Reminders */}
          <section className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.07] p-6 sm:p-8">
            <div className="flex items-start gap-3.5">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
              <div>
                <h3 className="text-base font-semibold text-amber-200">
                  Quick Reminders Before You Arrive
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm leading-6 text-amber-100/80">
                  <li>
                    &bull; Carry your <strong>fully charged laptop and charger</strong> for the hands-on workshops and Buildathon.
                  </li>
                  <li>
                    &bull; Report by <strong>9:00 AM</strong> for smooth check-in and seat allocation.
                  </li>
                  <li>
                    &bull; Workshop rooms are subject to final confirmation at the registration desk.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/15 bg-[linear-gradient(135deg,rgba(108,0,255,0.12),rgba(255,0,212,0.08))] p-6 sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF00D4]">
                Ready to Attend?
              </p>
              <h2 className="mt-2 text-2xl font-light tracking-tight sm:text-3xl">
                View your digital pass and workshop registrations.
              </h2>
            </div>

            <Link
              href="/dashboard"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#FF00D4] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-black transition-colors hover:bg-[#FF2D87]"
            >
              <span>Open Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
        </div>
      </div>
    </main>
  );
}
