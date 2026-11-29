"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Handshake, Sparkles, RefreshCw } from "lucide-react"

interface PublicSponsor {
  id: string
  name: string
  tier: string
  description?: string | null
  website_url?: string | null
  logo_url: string
  display_order: number
}

const TIER_META: Record<string, { label: string; description: string }> = {
  title: {
    label: "Title Partners",
    description: "Foundational organizations powering AWS Re:Invent Fest 2026."
  },
  technology: {
    label: "Technology Partners",
    description: "Technical communities and engineering groups driving hands-on learning."
  },
  sponsor: {
    label: "Event Sponsors",
    description: "Industry leaders supporting builders, workshops, and hackathon tracks."
  },
  community: {
    label: "Community Partners",
    description: "Developer communities and student groups uniting builders across campuses."
  }
}

const TIER_ORDER = ["title", "technology", "sponsor", "community"]

export default function SponsorsPage() {
  const [sponsors, setSponsors] = useState<PublicSponsor[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTier, setActiveTier] = useState<string>("all")

  useEffect(() => {
    async function loadSponsors() {
      try {
        setLoading(true)
        const res = await fetch("/api/sponsors")
        if (res.ok) {
          const data = await res.json()
          setSponsors(Array.isArray(data) ? data : [])
        }
      } catch {
        setSponsors([])
      } finally {
        setLoading(false)
      }
    }
    loadSponsors()
  }, [])

  const filtered =
    activeTier === "all"
      ? sponsors
      : sponsors.filter((s) => s.tier?.toLowerCase() === activeTier)

  const groupedTiers = TIER_ORDER.filter((tier) =>
    filtered.some((s) => (s.tier || "community").toLowerCase() === tier)
  )

  return (
    <main className="min-h-screen bg-[#050505] text-white pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* Hero Header */}
        <div className="border-b border-white/15 pb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FF00D4]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Ecosystem &amp; Support</span>
          </div>

          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h1 className="text-4xl font-light tracking-[-0.05em] sm:text-6xl lg:text-7xl">
              Sponsors <span className="text-[#FF00D4]">&amp;</span>
              <br />
              Community Partners.
            </h1>

            <p className="max-w-md text-sm leading-7 text-white/60 sm:text-base">
              Meet the organizations, developer groups, and community partners helping bring five days of cloud engineering, workshops, and innovation to LPU.
            </p>
          </div>

          {/* Tier Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {[
              { id: "all", label: "All Partners" },
              { id: "community", label: "Community Partners" },
              { id: "sponsor", label: "Event Sponsors" },
              { id: "technology", label: "Technology" },
              { id: "title", label: "Title" }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTier(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-wider transition ${
                  activeTier === tab.id
                    ? "bg-white text-black"
                    : "border border-white/15 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Core Founding Partners */}
        {(activeTier === "all" || activeTier === "title" || activeTier === "technology") && (
          <section className="mt-12 grid border-t border-white/15 sm:grid-cols-2">
            <div className="border-b border-white/15 py-8 pr-6 sm:border-r">
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/40">
                TITLE PARTNER
              </span>
              <div className="mt-5 flex flex-wrap items-center gap-6">
                <img
                  src="/partners/aws-cleanED.png"
                  alt="AWS"
                  className="h-12 w-auto object-contain"
                />
                <img
                  src="/partners/lpu-clean-boundaryED.png"
                  alt="Lovely Professional University"
                  className="h-12 w-auto object-contain"
                />
              </div>
              <p className="mt-4 text-sm text-white/60">
                Hosted at Lovely Professional University with AWS Student Builder Group.
              </p>
            </div>

            <div className="border-b border-white/15 py-8 sm:pl-8">
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/40">
                TECHNOLOGY PARTNER
              </span>
              <div className="mt-5 flex items-center gap-4">
                <img
                  src="/partners/awssbg-transparentED.png"
                  alt="AWS Student Builder Group"
                  className="h-12 w-auto object-contain"
                />
                <div>
                  <div className="text-base font-medium text-white">
                    AWS Student Builder Group
                  </div>
                  <div className="text-sm text-white/55">at LPU</div>
                </div>
              </div>
              <p className="mt-4 text-sm text-white/60">
                Organizing technical tracks, hands-on cloud labs, and the Builders Hackathon.
              </p>
            </div>
          </section>
        )}

        {/* Dynamic Sponsors & Community Partners from Backend (Supabase Public URLs) */}
        {loading ? (
          <div className="py-20 text-center text-sm text-white/50">
            <RefreshCw className="mx-auto mb-3 h-5 w-5 animate-spin text-white/40" />
            Loading sponsors &amp; community partners...
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-12 rounded-xl border border-white/10 bg-white/[0.02] px-6 py-16 text-center">
            <Handshake className="mx-auto mb-3 h-8 w-8 text-white/30" />
            <p className="text-base font-medium text-white/80">
              Community partners are being announced soon.
            </p>
            <p className="mt-1 text-sm text-white/45">
              Interested in partnering with AWS Re:Invent Fest 2026? Reach out at{" "}
              <a
                href="mailto:awsbuilders.lpu@gmail.com"
                className="text-[#FF00D4] underline"
              >
                awsbuilders.lpu@gmail.com
              </a>
              .
            </p>
          </div>
        ) : (
          <div className="mt-14 space-y-16">
            {groupedTiers.map((tier) => {
              const items = filtered.filter(
                (s) => (s.tier || "community").toLowerCase() === tier
              )
              const meta = TIER_META[tier] || {
                label: tier,
                description: ""
              }

              return (
                <section key={tier} className="space-y-6">
                  <div className="flex flex-col gap-2 border-b border-white/10 pb-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h2 className="text-2xl font-light tracking-tight text-white sm:text-3xl">
                        {meta.label}
                      </h2>
                      {meta.description && (
                        <p className="mt-1 text-sm text-white/55">{meta.description}</p>
                      )}
                    </div>
                    <span className="text-xs font-mono uppercase tracking-wider text-white/40">
                      {items.length} {items.length === 1 ? "Partner" : "Partners"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((partner) => {
                      const cardContent = (
                        <div className="group flex h-full flex-col justify-between border border-white/15 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-white/30 hover:bg-white/[0.04]">
                          <div>
                            <div className="flex h-28 items-center justify-center border border-white/10 bg-black/40 p-4">
                              <img
                                src={partner.logo_url}
                                alt={partner.name}
                                className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                              />
                            </div>

                            <div className="mt-5 flex items-start justify-between gap-3">
                              <h3 className="text-lg font-medium text-white">
                                {partner.name}
                              </h3>
                              {partner.website_url && (
                                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#FF2D87] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                              )}
                            </div>

                            {partner.description && (
                              <p className="mt-2 text-sm leading-relaxed text-white/55">
                                {partner.description}
                              </p>
                            )}
                          </div>

                          <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-white/40">
                            <span>{partner.tier} partner</span>
                            {partner.website_url && (
                              <span className="text-white/60 group-hover:text-white">
                                Visit &rarr;
                              </span>
                            )}
                          </div>
                        </div>
                      )

                      return partner.website_url ? (
                        <a
                          key={partner.id}
                          href={partner.website_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block h-full"
                        >
                          {cardContent}
                        </a>
                      ) : (
                        <div key={partner.id} className="h-full">
                          {cardContent}
                        </div>
                      )
                    })}
                  </div>
                </section>
              )
            })}
          </div>
        )}

        {/* CTA Banner */}
        <div className="mt-20 flex flex-col items-start justify-between gap-6 border border-white/15 bg-white/[0.02] p-8 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-xl font-medium text-white">
              Ready to join 5 days of cloud &amp; builder sessions?
            </h3>
            <p className="mt-1 text-sm text-white/55">
              Reserve your pass for AWS Re:Invent Fest 2026 at LPU.
            </p>
          </div>
          <Link
            href="/tickets"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wider text-black transition hover:bg-white/90"
          >
            <span>Get Your Pass</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  )
}
