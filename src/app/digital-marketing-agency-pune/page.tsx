import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LocalLandingPage } from "@/components/seo/LocalLandingPage";

export const metadata: Metadata = pageMetadata({ title: "Digital Marketing Agency in Pune | Digiroots", description: "Digiroots is a digital marketing agency serving Pune: websites, branding, social media, reels and Meta Ads for growing brands.", path: "/digital-marketing-agency-pune" });

export default function Page() {
  return <LocalLandingPage {...{"eyebrow": "[ Kolhapur / Pune / Remote ]", "h1": "Digital Marketing Agency in Pune", "intro": "Digiroots works with Pune brands on websites, social media, branding and performance marketing \u2014 a compact senior team, direct communication, and creative that stands out in a crowded feed.", "services": [["Brand & Web", "Identities and Next.js websites that make Pune startups and local businesses look established."], ["Social & Reels", "Content systems for Instagram and LinkedIn, from strategy to edited reels."], ["Performance Marketing", "Meta Ads and landing pages measured on leads and sales, not impressions alone."]], "faqs": [["Do you work remotely with Pune clients?", "Yes \u2014 strategy, design and reporting run online, with in-person meetings when a project needs them."], ["What services can we start with?", "Most clients start with a website or a monthly social media plan, then add ads once the foundation converts."], ["How do we get a quote?", "Email hello@digiroots.co with your business and goals; we reply within 24 hours with next steps."]], "related": [["Digital marketing agency in Kolhapur", "/digital-marketing-agency-kolhapur"], ["Our services", "/service"], ["Contact", "/contact"]]}} />;
}
