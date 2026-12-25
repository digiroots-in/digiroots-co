import { ImageResponse } from "next/og";
import { BLOG_POSTS, getBlogPost } from "@/data/blog";

// Branded 1200x630 cover per post: used as the blog card image, the post
// header image and the Open Graph / Twitter image. Generated at build time
// from post data — no stock photos, no extra asset files to maintain.
export const alt = "Digiroots guide cover";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

/**
 * Short cover titles (not the full H1): few words at large type stay
 * legible at blog-card size (~400px wide, a third of the 1200px cover)
 * and do not duplicate the post heading verbatim above the fold.
 */
const COVER_TITLES: Record<string, string> = {
  "digital-marketing-cost-kolhapur": "Digital marketing cost in Kolhapur",
  "how-to-choose-digital-marketing-agency-kolhapur": "Choosing an agency in Kolhapur",
  "website-cost-kolhapur": "Website cost in Kolhapur",
};

const ACCENTS: Record<string, string> = {
  "Digital Marketing": "#7ae559",
  "Agency Guide": "#b8e8a8",
  "Website Development": "#d5ebd3",
};

export default async function BlogCoverImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  const title = COVER_TITLES[slug] ?? post?.category ?? "Digiroots Guides";
  const category = post?.category ?? "Guides";
  const accent = ACCENTS[category] ?? "#7ae559";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#08330d",
          color: "#ffffff",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -140,
            top: -140,
            width: 420,
            height: 420,
            borderRadius: 9999,
            backgroundColor: accent,
            opacity: 0.22,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 90,
            bottom: -190,
            width: 300,
            height: 300,
            borderRadius: 9999,
            border: `36px solid ${accent}`,
            opacity: 0.35,
            display: "flex",
          }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "baseline", fontSize: 56, fontWeight: 700, letterSpacing: -1.5 }}>
            <span>digiroots</span>
            <span style={{ width: 16, height: 16, borderRadius: 9999, backgroundColor: "#7ae559", marginLeft: 5, display: "flex" }} />
          </div>
          <div
            style={{
              display: "flex",
              backgroundColor: accent,
              color: "#08330d",
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: 1,
              textTransform: "uppercase",
              padding: "14px 24px",
            }}
          >
            {category}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28, maxWidth: 1020 }}>
          <div style={{ display: "flex", width: 128, height: 14, backgroundColor: accent }} />
          <div style={{ fontSize: title.length > 34 ? 88 : 104, fontWeight: 700, lineHeight: 1.04, letterSpacing: -1 }}>
            {title}
          </div>
        </div>
        <div style={{ display: "flex", width: "100%", height: 14, backgroundColor: accent }} />
      </div>
    ),
    { ...size },
  );
}
