import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LocalLandingPage } from "@/components/seo/LocalLandingPage";

export const metadata: Metadata = pageMetadata({ title: "Social Media Marketing Agency in Kolhapur | Digiroots", description: "Social media marketing in Kolhapur: reels, graphics, content calendars and Meta Ads for local brands, by Digiroots.", path: "/social-media-marketing-kolhapur" });

export default function Page() {
  return <LocalLandingPage {...{"eyebrow": "[ Social Media & Creatives ]", "h1": "Social Media Marketing in Kolhapur", "intro": "Instagram-first social media for Kolhapur brands: reels, graphics and content calendars that look premium and sound human, planned around offers, festivals and local seasons.", "services": [["Reels & Video", "Short-form video with strong hooks and natural editing, made for shares and saves \u2014 not template filler."], ["Graphics & Campaigns", "Posters, carousels and campaign creatives in one consistent brand system."], ["Meta Ads", "Boosted posts and lead campaigns targeted by location and interest, tracked to enquiries."]], "faqs": [["How many posts and reels per month?", "Plans are customised by business type and season. We agree a monthly calendar before starting so you always know what ships."], ["Do you shoot content at our location?", "Content planning and editing are handled by us; shoot requirements are agreed per plan and location."], ["Can social media bring actual customers?", "Yes, when content, offers and ads work together \u2014 we track enquiries, not just likes."]], "related": [["Digital marketing agency in Kolhapur", "/digital-marketing-agency-kolhapur"], ["Website development in Kolhapur", "/website-development-kolhapur"], ["Pricing", "/pricing"]]}} />;
}
