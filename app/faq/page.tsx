"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Minus,
  Plus,
  Search,
  X,
} from "lucide-react";

type FaqCategory =
  | "all"
  | "perks"
  | "academics"
  | "certifications"
  | "hackathon";

interface FaqItem {
  id: string;
  number: string;
  category: Exclude<FaqCategory, "all">;
  categoryLabel: string;
  question: string;
  answer: string;
  details?: { label: string; value: string }[];
  cta?: { label: string; href: string };
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "goodies",
    number: "01",
    category: "perks",
    categoryLabel: "PERKS & GOODIES",
    question: "What goodies and perks are included with my pass?",
    answer:
      "Every registered attendee receives the official AWS Re:Invent Fest 2026 swag kit along with cloud credits and a full-year learning subscription.",
    details: [
      { label: "Merchandise", value: "AWS Mug, Pen & Sticker" },
      { label: "Event Kit", value: "Official ID Card & Lanyard" },
      { label: "Cloud Credits", value: "$25 AWS Credits" },
      { label: "Learning", value: "$549 AWS Skill Builder (1-Year)" },
    ],
  },
  {
    id: "aws-credits",
    number: "02",
    category: "perks",
    categoryLabel: "PERKS & GOODIES",
    question: "Which AWS Credits will be provided?",
    answer:
      "Credits for both the AWS Console and the AWS Builder Group will be provided to you, enabling you to build, test, and deploy cloud workloads throughout the festival and beyond.",
  },
  {
    id: "duty-leaves",
    number: "03",
    category: "academics",
    categoryLabel: "ATTENDANCE & ACADEMICS",
    question: "Will I receive Duty Leaves for attending the festival?",
    answer:
      "Yes. Full-day Duty Leaves covering 9:00 AM to 5:00 PM will be provided for the event days.",
  },
  {
    id: "ca-clashing",
    number: "04",
    category: "academics",
    categoryLabel: "ATTENDANCE & ACADEMICS",
    question: "What if my CA (Continuous Assessment) clashes with event timings?",
    answer:
      "You will be permitted to attend your scheduled CA. Immediately after completing your CA, you must report back to the event venue, as attendance will be marked at the venue.",
  },
  {
    id: "aws-certification",
    number: "05",
    category: "certifications",
    categoryLabel: "CERTIFICATIONS",
    question: "Who provides the AWS Certification?",
    answer:
      "The AWS Certification is officially provided by Amazon Web Services (AWS).",
  },
  {
    id: "voucher-claiming",
    number: "06",
    category: "certifications",
    categoryLabel: "CERTIFICATIONS",
    question: "How do I claim the AWS Certification Voucher?",
    answer:
      "To claim your AWS Certification Voucher, you must complete the assigned tasks and consistently maintain your streak.",
  },
  {
    id: "mlh-hack-days",
    number: "07",
    category: "hackathon",
    categoryLabel: "HACKATHON & VENUE",
    question: "How does MLH Hack Days work?",
    answer:
      "MLH Hack Days is a solo hackathon. Each participant builds their project individually using a Gemini API key.",
  },
  {
    id: "venue-details",
    number: "08",
    category: "hackathon",
    categoryLabel: "HACKATHON & VENUE",
    question: "Where can I find the venue details for sessions and workshops?",
    answer:
      "All venue details are published on the Schedule page of this event website. Sign in with the account you used during registration to view your session timings and assigned venues.",
    cta: { label: "Open Event Schedule", href: "/schedule" },
  },
];

const CATEGORIES: { id: FaqCategory; label: string }[] = [
  { id: "all", label: "All Topics" },
  { id: "perks", label: "Perks & Credits" },
  { id: "academics", label: "Duty Leaves & CA" },
  { id: "certifications", label: "AWS Certification" },
  { id: "hackathon", label: "Hackathon & Venue" },
];

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>("goodies");

  const counts = useMemo(() => {
    const map: Record<FaqCategory, number> = {
      all: FAQ_ITEMS.length,
      perks: 0,
      academics: 0,
      certifications: 0,
      hackathon: 0,
    };
    for (const item of FAQ_ITEMS) {
      map[item.category] += 1;
    }
    return map;
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchesCat =
        activeCategory === "all" || item.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        (item.details?.some(
          (d) =>
            d.label.toLowerCase().includes(q) ||
            d.value.toLowerCase().includes(q)
        ) ??
          false)
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
      {/* Subtle Ambient Background */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-40 top-0 h-[480px] w-[480px] rounded-full bg-[#6C00FF]/10 blur-[140px]" />
        <div className="absolute -right-40 bottom-0 h-[480px] w-[480px] rounded-full bg-[#FF00D4]/8 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 pb-24 pt-28 sm:px-10 sm:pt-36 lg:px-16">
        {/* Editorial Header */}
        <header className="border-b border-white/15 pb-12">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-[#FF00D4]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">
              Attendee Handbook · 2026
            </span>
          </div>

          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <h1 className="max-w-3xl text-[clamp(2.75rem,7vw,5.75rem)] font-extrabold leading-[0.9] tracking-[-0.06em]">
              ANSWERS FOR
              <br />
              <span className="text-[#FF00D4]">BUILDERS.</span>
            </h1>

            <p className="max-w-md text-sm leading-7 text-white/55 sm:text-base">
              Clear guidelines on swag kits, AWS credits, certification
              vouchers, Duty Leaves, CA clashes, MLH Hack Days, and event
              venues.
            </p>
          </div>

          {/* Search Bar */}
          <div className="mt-10 max-w-xl">
            <div className="flex items-center gap-3 border-b border-white/20 pb-3 transition-colors focus-within:border-[#FF00D4]">
              <Search className="h-4 w-4 shrink-0 text-white/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions, credits, Duty Leaves, vouchers..."
                className="w-full bg-transparent text-sm text-white placeholder-white/30 outline-none sm:text-base"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="text-white/40 transition-colors hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Two-Column Content */}
        <div className="mt-12 grid gap-12 lg:grid-cols-[0.32fr_0.68fr] lg:gap-16">
          {/* Left Sticky Rail */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
              Filter by Topic
            </p>

            <nav className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`group flex items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-xs font-medium tracking-wide transition-all lg:w-full ${
                      active
                        ? "bg-white/[0.07] text-white"
                        : "text-white/50 hover:bg-white/[0.03] hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-colors ${
                          active ? "bg-[#FF00D4]" : "bg-white/20"
                        }`}
                      />
                      {cat.label}
                    </span>
                    <span className="ml-3 font-mono text-[11px] text-white/35">
                      {String(counts[cat.id]).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-10 hidden border-t border-white/12 pt-8 lg:block">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF00D4]">
                Direct Support
              </p>
              <p className="mt-2 text-xs leading-6 text-white/50">
                Have a question not listed here? Reach out to the AWS Student
                Builder Group LPU operations desk.
              </p>
              <a
                href="mailto:awsbuilders@awslpu.in"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white transition-colors hover:text-[#FF00D4]"
              >
                <span>awsbuilders@awslpu.in</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </aside>

          {/* Right Accordion List */}
          <section aria-label="FAQ list">
            {filteredItems.length === 0 ? (
              <div className="border-t border-white/12 py-16 text-center">
                <p className="text-sm text-white/50">
                  No questions matched &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("all");
                  }}
                  className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FF00D4] hover:underline"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="border-t border-white/15">
                {filteredItems.map((item) => {
                  const isOpen = openId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="border-b border-white/12 transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        aria-expanded={isOpen}
                        className="group flex w-full items-start justify-between gap-6 py-7 text-left"
                      >
                        <div className="flex items-baseline gap-5 sm:gap-8">
                          <span className="font-mono text-xs font-semibold text-white/30 transition-colors group-hover:text-[#FF00D4]">
                            {item.number}
                          </span>
                          <div>
                            <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF00D4]/85">
                              {item.categoryLabel}
                            </span>
                            <h2 className="text-lg font-semibold tracking-tight text-white transition-colors group-hover:text-white/90 sm:text-xl">
                              {item.question}
                            </h2>
                          </div>
                        </div>

                        <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/60 transition-all group-hover:border-[#FF00D4]/50 group-hover:text-white">
                          {isOpen ? (
                            <Minus className="h-3.5 w-3.5 text-[#FF00D4]" />
                          ) : (
                            <Plus className="h-3.5 w-3.5" />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="pb-8 pl-9 pr-4 sm:pl-14 sm:pr-12">
                          <p className="text-sm leading-7 text-white/70 sm:text-base">
                            {item.answer}
                          </p>

                          {item.details && (
                            <div className="mt-5 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
                              {item.details.map((detail) => (
                                <div
                                  key={detail.label}
                                  className="rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3"
                                >
                                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
                                    {detail.label}
                                  </p>
                                  <p className="mt-1 text-sm font-medium text-white">
                                    {detail.value}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}

                          {item.cta && (
                            <div className="mt-6">
                              <Link
                                href={item.cta.href}
                                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#FF00D4] transition-colors hover:text-white"
                              >
                                <span>{item.cta.label}</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        {/* Bottom CTA Strip */}
        <footer className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-white/15 pt-10 sm:flex-row sm:items-center">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
              Ready for Re:Invent Fest 2026?
            </p>
            <p className="mt-1 text-lg font-medium tracking-tight text-white">
              Check your schedule or grab your festival pass.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/schedule"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-white/50"
            >
              <span>View Schedule</span>
            </Link>
            <Link
              href="/tickets"
              className="inline-flex items-center gap-2 rounded-lg bg-[#FF00D4] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-black transition-colors hover:bg-[#FF2D87]"
            >
              <span>Get Tickets</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
