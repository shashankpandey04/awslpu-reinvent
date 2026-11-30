"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CalendarDays,
  ChevronDown,
  Code2,
  Coins,
  Gift,
  GraduationCap,
  HelpCircle,
  MapPin,
  Sparkles,
} from "lucide-react";

type FaqCategory = "all" | "perks" | "certifications" | "hackathon" | "academics";

interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, "all">;
  categoryLabel: string;
  question: string;
  answer: string;
  highlights?: string[];
  cta?: { label: string; href: string };
  icon: typeof Gift;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "goodies",
    category: "perks",
    categoryLabel: "Perks & Goodies",
    question: "What goodies and perks are included with the pass?",
    answer:
      "Attendees receive an official AWS Re:Invent Fest 2026 swag kit along with cloud learning credits and subscriptions.",
    highlights: [
      "AWS Mug",
      "Pen & Sticker",
      "Official ID Card & Lanyard",
      "$25 AWS Credits",
      "$549 AWS Skill Builder 1-Year Subscription",
    ],
    icon: Gift,
  },
  {
    id: "aws-credits",
    category: "perks",
    categoryLabel: "Perks & Goodies",
    question: "Which AWS Credits will be provided?",
    answer:
      "Credits for both the AWS Console and the AWS Builder Group will be provided to you so you can build, experiment, and deploy projects during and after the festival.",
    icon: Coins,
  },
  {
    id: "duty-leaves",
    category: "academics",
    categoryLabel: "Attendance & Academics",
    question: "Will I get Duty Leaves for attending the event?",
    answer:
      "Yes, you will receive full-day Duty Leaves from 9:00 AM to 5:00 PM for the event.",
    icon: GraduationCap,
  },
  {
    id: "ca-clashing",
    category: "academics",
    categoryLabel: "Attendance & Academics",
    question: "What if my CA (Continuous Assessment) clashes with the event?",
    answer:
      "You will be allowed to attend your CA. Right after your CA finishes, you must return to the event venue as your event attendance will be marked there.",
    icon: CalendarDays,
  },
  {
    id: "aws-certification",
    category: "certifications",
    categoryLabel: "Certifications",
    question: "Who provides the AWS Certification?",
    answer:
      "The AWS Certification is officially provided by Amazon Web Services (AWS).",
    icon: Award,
  },
  {
    id: "voucher-claiming",
    category: "certifications",
    categoryLabel: "Certifications",
    question: "How can I claim the AWS Certification Voucher?",
    answer:
      "To claim the AWS Certification Voucher, you must complete the assigned tasks and consistently maintain your streak.",
    icon: Sparkles,
  },
  {
    id: "mlh-hack-days",
    category: "hackathon",
    categoryLabel: "Hackathon & Venue",
    question: "How does MLH Hack Days work?",
    answer:
      "MLH Hack Days is a solo hackathon. Each participant builds their project individually using a Gemini API key.",
    icon: Code2,
  },
  {
    id: "venue-details",
    category: "hackathon",
    categoryLabel: "Hackathon & Venue",
    question: "Where can I check the venue details for sessions and workshops?",
    answer:
      "All venue details are communicated on the Schedule page of this event website. Make sure you are signed in with the account you created during registration to view your assigned venues and sessions.",
    cta: { label: "View Event Schedule", href: "/schedule" },
    icon: MapPin,
  },
];

const CATEGORY_TABS: { id: FaqCategory; label: string }[] = [
  { id: "all", label: "All Questions" },
  { id: "perks", label: "Perks & Credits" },
  { id: "academics", label: "Duty Leaves & CA" },
  { id: "certifications", label: "AWS Certification" },
  { id: "hackathon", label: "Hackathon & Venue" },
];

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>("all");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(FAQ_ITEMS.map((item) => [item.id, true]))
  );

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredItems =
    activeCategory === "all"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <main className="min-h-screen bg-[#050505] pt-28 pb-24 text-white sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="border-b border-white/15 pb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FF00D4]">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Attendee Guide</span>
          </div>

          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h1 className="text-4xl font-light tracking-[-0.05em] sm:text-6xl lg:text-7xl">
              Frequently Asked <span className="text-[#FF00D4]">Questions.</span>
            </h1>

            <p className="max-w-md text-sm leading-7 text-white/60 sm:text-base">
              Everything you need to know about goodies, AWS credits, certification vouchers, Duty Leaves, CA clashes, MLH Hack Days, and venue details.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            {CATEGORY_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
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

        <div className="mt-10 grid gap-4">
          {filteredItems.map((item) => {
            const Icon = item.icon;
            const isOpen = !!openIds[item.id];

            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-white/12 bg-white/[0.025] transition-colors hover:border-white/25"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-8 sm:py-6"
                >
                  <div className="flex items-start gap-4 sm:items-center">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF00D4]/30 bg-[#FF00D4]/10 text-[#FF00D4] sm:mt-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
                        {item.categoryLabel}
                      </span>
                      <h2 className="mt-1 text-base font-medium tracking-tight text-white sm:text-lg">
                        {item.question}
                      </h2>
                    </div>
                  </div>

                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-white/50 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#FF00D4]" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-white/10 px-6 pb-6 pt-4 sm:px-8 sm:pl-[5.5rem]">
                    <p className="text-sm leading-7 text-white/75 sm:text-base">
                      {item.answer}
                    </p>

                    {item.highlights && item.highlights.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="inline-flex items-center rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/90"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    )}

                    {item.cta && (
                      <div className="mt-5">
                        <Link
                          href={item.cta.href}
                          className="inline-flex items-center gap-2 rounded-lg border border-[#FF00D4]/40 bg-[#FF00D4]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#FF00D4] hover:text-black"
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

        <div className="mt-14 rounded-2xl border border-white/15 bg-[linear-gradient(135deg,rgba(108,0,255,0.12),rgba(255,0,212,0.08))] p-6 sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF00D4]">
                Still need help?
              </p>
              <h2 className="mt-2 text-2xl font-light tracking-tight sm:text-3xl">
                Check the live schedule or reach out to our team.
              </h2>
              <p className="mt-2 text-sm text-white/60">
                Contact us at{" "}
                <a
                  href="mailto:awsbuilders@awslpu.in"
                  className="text-white underline hover:text-[#FF00D4]"
                >
                  awsbuilders@awslpu.in
                </a>{" "}
                for any additional queries.
              </p>
            </div>

            <Link
              href="/schedule"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#FF00D4] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-black transition-colors hover:bg-[#FF2D87]"
            >
              <span>Explore Schedule</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
