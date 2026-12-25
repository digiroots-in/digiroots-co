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
  const title = post?.title ?? "Digiroots Guides";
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
          padding: "64px 72px",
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
          <div style={{ display: "flex", alignItems: "baseline", fontSize: 44, fontWeight: 700, letterSpacing: -1.5 }}>
            <span>digiroots</span>
            <span style={{ width: 13, height: 13, borderRadius: 9999, backgroundColor: "#7ae559", marginLeft: 5, display: "flex" }} />
          </div>
          <div
            style={{
              display: "flex",
              backgroundColor: accent,
              color: "#08330d",
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 1,
              textTransform: "uppercase",
              padding: "10px 18px",
            }}
          >
            {category}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 980 }}>
          <div style={{ display: "flex", width: 96, height: 10, backgroundColor: accent }} />
          <div style={{ fontSize: title.length > 58 ? 62 : 72, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1 }}>
            {title}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#b8e8a8" }}>
          <span>Guide for Kolhapur &amp; Pune businesses</span>
          <span>digiroots.co/blog</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
