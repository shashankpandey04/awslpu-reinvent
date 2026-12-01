import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Agenda",
  description:
    "Full 3-day agenda for AWS re:Invent Watch & Build Party 2026 (02–04 Dec 2026) at Lovely Professional University: keynotes, parallel workshops, Buildathon, and room allocations.",
  alternates: { canonical: "/agenda" },
  openGraph: {
    url: "/agenda",
    title: "Agenda | Re:Invent Fest 2026",
    images: [OG_IMAGE],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
