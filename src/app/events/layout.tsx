import type { Metadata } from "next";

const url = "https://codex-globe.vercel.app/events";

export const metadata: Metadata = {
  title: "ChatGPT Codex Events Globe | Live Community Meetups & Hackathons",
  description:
    "Interactive 3D globe and flat map of ChatGPT Codex community meetups and hackathons worldwide, synced daily from luma.com/codex-community.",
  openGraph: {
    title: "ChatGPT Codex Events Globe",
    description:
      "Live global map of ChatGPT Codex community meetups & hackathons, synced daily from Luma.",
    url,
    siteName: "ChatGPT Codex Globe",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ChatGPT Codex Events Globe",
    description:
      "Live global map of ChatGPT Codex community meetups & hackathons, synced daily from Luma.",
  },
  alternates: {
    canonical: url,
  },
};

export default function EventsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
