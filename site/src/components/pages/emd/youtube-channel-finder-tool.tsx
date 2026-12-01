"use client";

import { useMemo, useState } from "react";
import { ArrowRight, ExternalLink, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface YoutubeFinderChannel {
  handle: string;
  niches: string[];
  videoCount: number;
  medianViews: number | null;
  bestVideoTitle: string;
  bestVideoUrl: string;
  bestVideoViews: number | null;
}

const VIEW_TIERS = [
  { label: "Any views", min: 0 },
  { label: "10K+", min: 10_000 },
  { label: "50K+", min: 50_000 },
  { label: "100K+", min: 100_000 },
  { label: "500K+", min: 500_000 },
] as const;

function fmt(n: number | null): string {
  if (n == null) return "—";
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toLocaleString();
}

export function YouTubeChannelFinderTool({
  channels,
  snapshotDate,
}: {
  channels: YoutubeFinderChannel[];
  snapshotDate: string;
}) {
  const [query, setQuery] = useState("");
  const [niche, setNiche] = useState("all");
  const [minViews, setMinViews] = useState(0);

  const niches = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of channels) {
      for (const n of c.niches) counts.set(n, (counts.get(n) ?? 0) + 1);
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([slug, count]) => ({ slug, count }));
  }, [channels]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^@/, "");
    return channels
      .filter((c) => {
        if (niche !== "all" && !c.niches.includes(niche)) return false;
        if (minViews > 0 && (c.medianViews ?? 0) < minViews) return false;
        if (!q) return true;
        return (
          c.handle.toLowerCase().includes(q) ||
          c.bestVideoTitle.toLowerCase().includes(q) ||
          c.niches.some((n) => n.toLowerCase().includes(q))
        );
      })
      .slice(0, 18);
  }, [channels, niche, minViews, query]);

  const trimmed = query.trim();
  const ytChannelsSearchUrl = trimmed
    ? `https://www.youtube.com/results?search_query=${encodeURIComponent(trimmed)}&sp=EgIQAg%253D%253D`
    : "https://www.youtube.com/results?search_query=shorts+creator&sp=EgIQAg%253D%253D";
  const ytShortsSearchUrl = trimmed
    ? `https://www.youtube.com/results?search_query=${encodeURIComponent(`${trimmed} #shorts`)}`
    : "https://www.youtube.com/results?search_query=viral+shorts";

  return (
    <div className="mt-8 rounded-[24px] border border-hairline bg-surface p-5 sm:p-7">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex-1">
          <label htmlFor="yt-channel-finder-q" className="eyebrow block text-muted">
            Search indexed YouTube channels or build a live channel query
          </label>
          <div className="relative mt-2.5">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-2/60" aria-hidden="true" />
            <input
              id="yt-channel-finder-q"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a niche, topic, or @handle (e.g. fitness, skincare, ai)..."
              className="h-11 w-full rounded-btn border border-hairline bg-paper pl-10 pr-4 text-[15px] text-ink outline-none placeholder:text-ink-2/55 focus:border-ink"
            />
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="yt-min-views" className="sr-only">Minimum median views</label>
          <select
            id="yt-min-views"
            value={minViews}
            onChange={(e) => setMinViews(Number(e.target.value))}
            className="h-11 rounded-btn border border-hairline bg-paper px-3 text-[14px] text-ink outline-none focus:border-ink"
          >
            {VIEW_TIERS.map((t) => (
              <option key={t.min} value={t.min}>{t.label}</option>
            ))}
          </select>
          <a
            href={ytChannelsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-1.5 rounded-btn border border-hairline bg-paper px-4 text-[14px] font-medium text-ink transition-colors hover:bg-surface-2"
          >
            Search YouTube Channels <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {niches.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Filter by niche">
          <button
            type="button"
            onClick={() => setNiche("all")}
            aria-pressed={niche === "all"}
            className={`rounded-chip px-3 py-1.5 text-[12px] font-medium transition-colors ${
              niche === "all" ? "bg-ink text-paper" : "bg-paper text-ink-2 hover:text-ink"
            }`}
          >
            All niches ({channels.length})
          </button>
          {niches.slice(0, 10).map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setNiche(item.slug)}
              aria-pressed={niche === item.slug}
              className={`rounded-chip px-3 py-1.5 text-[12px] font-medium transition-colors ${
                niche === item.slug ? "bg-ink text-paper" : "bg-paper text-ink-2 hover:text-ink"
              }`}
            >
              {item.slug.replace(/-/g, " ")} ({item.count})
            </button>
          ))}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-[12px] text-ink-2/75">
        <span>
          Showing {filtered.length} breakout YouTube channel{filtered.length === 1 ? "" : "s"} from ContHunt&apos;s {snapshotDate} public snapshot
        </span>
        <a
          href={ytShortsSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-hairline underline-offset-4 hover:text-ink"
        >
          Open matching YouTube Shorts search →
        </a>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ch) => (
            <div key={ch.handle} className="flex flex-col justify-between gap-3 rounded-[16px] border border-hairline bg-paper p-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`https://www.youtube.com/@${encodeURIComponent(ch.handle)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="truncate text-[15px] font-semibold text-ink hover:underline"
                  >
                    @{ch.handle}
                  </a>
                  <span className="shrink-0 font-mono text-[11px] tabular-nums text-ink-2/75">
                    {fmt(ch.medianViews)} med
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-ink-2/80">
                  {ch.bestVideoTitle}
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-hairline/70 pt-2.5 text-[12px]">
                <a
                  href={ch.bestVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-2/80 underline decoration-hairline underline-offset-4 hover:text-ink"
                >
                  Top clip ({fmt(ch.bestVideoViews)})
                </a>
                <a
                  href={`https://conthunt.app/analyze-youtube-shorts-account?handle=${encodeURIComponent(ch.handle)}`}
                  className="font-medium text-ink hover:underline"
                >
                  Analyze →
                </a>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-[16px] border border-hairline bg-paper p-5 text-[14px] text-ink-2/80">
          No channels in the dated snapshot match &ldquo;{query.trim()}&rdquo;. Use{" "}
          <a href={ytChannelsSearchUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline">
            Search YouTube Channels
          </a>{" "}
          above for a live YouTube query, or run a full cross-platform channel discovery pass in{" "}
          <a href="https://conthunt.app/tools/youtube-shorts-outlier-finder" className="font-medium text-ink underline">
            ContHunt&apos;s YouTube Shorts Outlier Finder
          </a>.
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
        <p className="max-w-[56ch] text-[12px] text-ink-2/70">
          Curated breakout snapshot ({snapshotDate}) — not a full YouTube census. For live niche channel search across YouTube Shorts, TikTok, and Reels, use ContHunt.
        </p>
        <Button href="https://conthunt.app/tools/youtube-shorts-outlier-finder" size="sm">
          Open full YouTube finder <ArrowRight className="size-3.5" />
        </Button>
      </div>
    </div>
  );
}
