import { NextResponse } from "next/server";
import { absoluteUrl } from "@/lib/seo/site";
import { SITE_VIDEOS } from "@/lib/seo/videos";

export const runtime = "nodejs";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function GET() {
  const urls = SITE_VIDEOS.map((video) => {
    const loc = escapeXml(absoluteUrl(video.pagePath));
    const thumb = escapeXml(absoluteUrl(video.thumbnailPath));
    const title = escapeXml(video.name);
    const description = escapeXml(video.description);
    const contentLoc = escapeXml(absoluteUrl(video.contentPath));
    const pubDate = escapeXml(video.uploadDate);
    return [
      "  <url>",
      `    <loc>${loc}</loc>`,
      "    <video:video>",
      `      <video:thumbnail_loc>${thumb}</video:thumbnail_loc>`,
      `      <video:title>${title}</video:title>`,
      `      <video:description>${description}</video:description>`,
      `      <video:content_loc>${contentLoc}</video:content_loc>`,
      `      <video:duration>${video.durationSeconds}</video:duration>`,
      `      <video:publication_date>${pubDate}</video:publication_date>`,
      "      <video:family_friendly>yes</video:family_friendly>",
      "    </video:video>",
      "  </url>",
    ].join("\n");
  }).join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">',
    urls,
    "</urlset>",
    "",
  ].join("\n");

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
