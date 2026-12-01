export interface SiteVideoAsset {
  readonly id: string;
  /** Canonical page path where this video is visibly embedded. */
  readonly pagePath: string;
  readonly name: string;
  readonly description: string;
  /** Site-relative path under public/ (e.g. "/media/deepdive/deepdive-1280.mp4"). */
  readonly contentPath: string;
  readonly mobileContentPath?: string;
  /** Site-relative thumbnail path (1280x720 .webp or .jpg). */
  readonly thumbnailPath: string;
  /** ISO 8601 date with timezone, e.g. "2026-10-22T00:00:00Z". */
  readonly uploadDate: string;
  /** ISO 8601 duration, e.g. "PT15S". */
  readonly duration: string;
  readonly durationSeconds: number;
  readonly width: number;
  readonly height: number;
  /** Visual/on-screen walkthrough transcript rendered visibly in a collapsible <details> block. */
  readonly transcript: string;
  readonly clips?: readonly { name: string; startOffset: number; endOffset: number }[];
}

const DEEPDIVE_DESKTOP = "/media/deepdive/deepdive-1280.mp4";
const DEEPDIVE_MOBILE = "/media/deepdive/deepdive-720.mp4";
const DEEPDIVE_POSTER = "/media/deepdive/poster.webp";
const DEEPDIVE_UPLOAD_DATE = "2026-10-22T00:00:00Z";

export const HOME_DEEPDIVE_VIDEO: SiteVideoAsset = {
  id: "conthunt-deep-search-walkthrough",
  pagePath: "/",
  name: "ContHunt Deep Search Walkthrough: Analyzing Saved Short-Form Videos",
  description:
    "Product recording showing how ContHunt Deep Search lets teams ask follow-up questions about hooks, structure, and audience fit across saved TikTok, Instagram Reels, and YouTube Shorts clips.",
  contentPath: DEEPDIVE_DESKTOP,
  mobileContentPath: DEEPDIVE_MOBILE,
  thumbnailPath: DEEPDIVE_POSTER,
  uploadDate: DEEPDIVE_UPLOAD_DATE,
  duration: "PT15S",
  durationSeconds: 15,
  width: 1280,
  height: 720,
  transcript:
    "0:00-0:05: Screen opens inside ContHunt Deep Search with a saved short-form video board loaded beside the AI research chat. 0:05-0:10: The user selects a saved clip and asks follow-up questions about the opening hook, structure, and why viewers kept watching. 0:10-0:15: ContHunt returns an evidence-backed breakdown linked directly to the underlying public video so creative teams can turn patterns into their next brief.",
  clips: [
    { name: "Open saved short-form video board", startOffset: 0, endOffset: 5 },
    { name: "Ask follow-up questions about hook and structure", startOffset: 5, endOffset: 10 },
    { name: "Review evidence-backed creative breakdown", startOffset: 10, endOffset: 15 },
  ],
};

export const SITE_VIDEOS: readonly SiteVideoAsset[] = [
  HOME_DEEPDIVE_VIDEO,
  {
    id: "deep-search-vs-kalodata-demo",
    pagePath: "/compare/conthunt-vs-kalodata",
    name: "ContHunt Deep Search Demo: Cross-Platform Creative Research vs TikTok Shop Dashboards",
    description:
      "15-second product recording of ContHunt Deep Search analyzing saved TikTok, Instagram Reels, and YouTube Shorts clips for hooks and creative patterns alongside the ContHunt vs Kalodata comparison.",
    contentPath: DEEPDIVE_DESKTOP,
    mobileContentPath: DEEPDIVE_MOBILE,
    thumbnailPath: DEEPDIVE_POSTER,
    uploadDate: DEEPDIVE_UPLOAD_DATE,
    duration: "PT15S",
    durationSeconds: 15,
    width: 1280,
    height: 720,
    transcript:
      "0:00-0:05: ContHunt opens a cross-platform research board alongside the Deep Search agent workspace. 0:05-0:10: Instead of stopping at TikTok Shop GMV estimates, the user queries saved clips across TikTok, Reels, and Shorts for repeatable hook and format mechanics. 0:10-0:15: ContHunt outputs structured evidence tied directly to source videos so teams can script their next creative test.",
  },
  {
    id: "deep-search-vs-shortimize-demo",
    pagePath: "/compare/conthunt-vs-shortimize",
    name: "ContHunt Deep Search Demo: Pre-Production Hook Research vs Account Tracking",
    description:
      "15-second product recording showing ContHunt Deep Search breaking down hooks and creative structure across saved short-form clips in the ContHunt vs Shortimize comparison.",
    contentPath: DEEPDIVE_DESKTOP,
    mobileContentPath: DEEPDIVE_MOBILE,
    thumbnailPath: DEEPDIVE_POSTER,
    uploadDate: DEEPDIVE_UPLOAD_DATE,
    duration: "PT15S",
    durationSeconds: 15,
    width: 1280,
    height: 720,
    transcript:
      "0:00-0:05: ContHunt displays saved short-form videos inside an interactive Deep Search workspace. 0:05-0:10: While account trackers monitor views after posting, ContHunt lets creative teams interrogate a clip's opening hook, pacing, and audience fit before filming. 0:10-0:15: Follow-up answers stay linked to source clips for fast UGC and creative brief handoff.",
  },
  {
    id: "kalodata-alternatives-deep-search-demo",
    pagePath: "/blog/kalodata-pricing-alternatives",
    name: "ContHunt Deep Search Walkthrough for Teams Comparing Kalodata Alternatives",
    description:
      "15-second walkthrough of ContHunt Deep Search analyzing public TikTok, Instagram Reels, and YouTube Shorts hooks as a cross-platform creative research alternative to TikTok Shop dashboards.",
    contentPath: DEEPDIVE_DESKTOP,
    mobileContentPath: DEEPDIVE_MOBILE,
    thumbnailPath: DEEPDIVE_POSTER,
    uploadDate: DEEPDIVE_UPLOAD_DATE,
    duration: "PT15S",
    durationSeconds: 15,
    width: 1280,
    height: 720,
    transcript:
      "0:00-0:05: ContHunt opens a saved short-form board with public videos from TikTok, Reels, and Shorts ready for analysis. 0:05-0:10: The user asks the Deep Search agent to inspect the opening hook, narrative structure, and audience angle of a saved clip. 0:10-0:15: ContHunt returns an evidence-backed answer pointing directly to the source clip for creative scripting.",
  },
  {
    id: "shortimize-alternatives-deep-search-demo",
    pagePath: "/blog/shortimize-alternatives",
    name: "ContHunt Deep Search Walkthrough for Teams Comparing Shortimize Alternatives",
    description:
      "15-second walkthrough of ContHunt Deep Search inspecting hooks, formats, and audience fit across TikTok, Instagram Reels, and YouTube Shorts.",
    contentPath: DEEPDIVE_DESKTOP,
    mobileContentPath: DEEPDIVE_MOBILE,
    thumbnailPath: DEEPDIVE_POSTER,
    uploadDate: DEEPDIVE_UPLOAD_DATE,
    duration: "PT15S",
    durationSeconds: 15,
    width: 1280,
    height: 720,
    transcript:
      "0:00-0:05: ContHunt loads a saved short-form video board next to the Deep Search chat interface. 0:05-0:10: The user asks follow-up questions about why a breakout video held viewer attention and how its hook is structured. 0:10-0:15: ContHunt surfaces structured creative insights tied directly to the reference video for pre-production planning.",
  },
  {
    id: "benchmark-2026-deep-search-demo",
    pagePath: "/blog/short-form-video-engagement-benchmark-2026",
    name: "ContHunt Deep Search Walkthrough: Inspecting Outlier Clips Behind the 2026 Benchmark",
    description:
      "15-second product recording showing how ContHunt Deep Search analyzes the hooks, pacing, and creative patterns behind top-performing TikTok, Reels, and YouTube Shorts clips.",
    contentPath: DEEPDIVE_DESKTOP,
    mobileContentPath: DEEPDIVE_MOBILE,
    thumbnailPath: DEEPDIVE_POSTER,
    uploadDate: DEEPDIVE_UPLOAD_DATE,
    duration: "PT15S",
    durationSeconds: 15,
    width: 1280,
    height: 720,
    transcript:
      "0:00-0:05: ContHunt opens a board of public short-form video clips beside the Deep Search analysis thread. 0:05-0:10: After spotting high like-to-view or outlier performance in the 2026 benchmark, the user inspects a clip's opening hook and structure in Deep Search. 0:10-0:15: ContHunt returns a clip-level creative breakdown teams can translate directly into their next test.",
  },
];

const BY_PATH = new Map(SITE_VIDEOS.map((video) => [video.pagePath, video] as const));

export function getVideoForPath(pagePath: string): SiteVideoAsset | undefined {
  return BY_PATH.get(pagePath);
}
