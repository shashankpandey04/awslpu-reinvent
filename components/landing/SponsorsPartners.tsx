"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface CommunityPartner {
  id: string;
  name: string;
  tier: string;
  logo_url: string;
  website_url?: string | null;
}

const sponsors = [
  { name: "Title Partner", tier: "TITLE" },
  { name: "Technology Partner", tier: "TECHNOLOGY" },
  { name: "Community Partner", tier: "COMMUNITY" },
];

export function SponsorsPartners() {
  const [communityPartners, setCommunityPartners] = useState<CommunityPartner[]>([]);

  useEffect(() => {
    let active = true;
    fetch("/api/sponsors")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (active && Array.isArray(data)) {
          setCommunityPartners(data.filter((p) => p.tier === "community" || p.tier === "sponsor"));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="partners"
      className="relative isolate overflow-hidden bg-[#050505] px-6 py-16 text-white sm:px-10 sm:py-20 lg:px-16 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_100%,rgba(108,0,255,0.10),transparent_55%)]"
      />

      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-4xl font-light tracking-[-0.06em] sm:text-6xl lg:text-7xl">
              Sponsors <span className="text-[#FF00D4]">&</span>
              <br />
              Partners.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-white/55 sm:text-base">
            The organizations and communities helping bring builders together
            and make new possibilities happen.
          </p>
        </div>

        <div className="mt-12 grid border-t border-white/15 sm:mt-16 sm:grid-cols-3">
          {sponsors.map((sponsor, index) => (
            <Link
              key={sponsor.tier}
              href="/sponsors"
              className={`group flex min-h-36 flex-col justify-between border-b border-white/15 px-5 py-6 transition-colors duration-300 hover:bg-white/2.5 sm:min-h-44 sm:px-7 sm:py-8 ${
                index !== 0 ? "sm:border-l" : ""
              }`}
            >
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/40">
                {sponsor.tier}
              </span>

              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-lg font-light text-white/75 transition-colors duration-300 group-hover:text-white sm:text-xl">
                    {sponsor.name}
                  </span>

                  <span className="text-[#FF2D87] transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </div>

                {sponsor.tier === "TITLE" && (
                  <div className="mt-4 flex max-w-full items-center gap-4 overflow-hidden sm:gap-6">
                    <img
                      src="/partners/aws-cleanED.png"
                      alt="AWS"
                      className="h-10 max-w-[35%] w-auto shrink object-contain sm:h-12"
                    />
                    <img
                      src="/partners/lpu-clean-boundaryED.png"
                      alt="LPU"
                      className="h-10 max-w-[55%] w-auto shrink object-contain sm:h-12"
                    />
                  </div>
                )}

                {sponsor.tier === "TECHNOLOGY" && (
                  <div className="mt-4 flex items-center gap-3 sm:gap-4">
                    <img
                      src="/partners/awssbg-transparentED.png"
                      alt="AWS SBG"
                      className="h-11 w-auto shrink-0 object-contain sm:h-12"
                    />
                    <span className="text-sm font-medium leading-tight tracking-tight text-white sm:text-base">
                      AWS Student Builder Group <br />
                      <span className="text-white/55">at LPU</span>
                    </span>
                  </div>
                )}

                {sponsor.tier === "COMMUNITY" && (
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    {communityPartners.length > 0 ? (
                      communityPartners.slice(0, 4).map((cp) => (
                        <img
                          key={cp.id}
                          src={cp.logo_url}
                          alt={cp.name}
                          title={cp.name}
                          className="h-10 max-w-[110px] w-auto object-contain"
                        />
                      ))
                    ) : (
                      <span className="text-xs text-white/45">
                        View all community partners &amp; sponsors
                      </span>
                    )}
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
