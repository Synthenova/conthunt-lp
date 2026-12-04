import { CHROME_EXTENSION_URL } from "@/lib/links";

export interface ExtensionFeature {
  readonly title: string;
  readonly detail: string;
}

export interface ExtensionScreenshot {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
}

export interface ExtensionFaq {
  readonly question: string;
  readonly answer: string;
}

export const CHROME_EXTENSION_PAGE = {
  path: "/chrome-extension",
  installUrl: CHROME_EXTENSION_URL,
  version: "1.0.2",
  updated: "2026-12-04",
  seoTitle: "ContHunt Chrome Extension: Reels & TikTok Outlier Finder",
  metaDescription:
    "Spot 2x+ outlier Instagram Reels and TikToks for free in Chrome with no account required, then save, analyze hooks, and ask your boards.",
  h1: "ContHunt Chrome Extension: Instagram Reels & TikTok outlier finder",
  subtitle:
    "See which Instagram Reels and TikToks outperformed a creator's median right on their profile grid — free, local in your browser, with no account required. Sign in to save videos to boards, break down hooks, and ask questions across your swipe file.",
  freeFeatures: [
    {
      title: "Automatic 2x+ outlier badges",
      detail:
        "Highlights every Reel or TikTok that beat the creator's settled median plays by 2x or more, directly on the profile grid and video viewer.",
    },
    {
      title: "Top 3 video highlights",
      detail:
        "Flags the top three highest-performing recent clips on any Instagram Reels or TikTok profile so standout formats jump off the grid.",
    },
    {
      title: "Creator stats bar",
      detail:
        "Shows settled median plays, outlier count, posting pace (posts per day), and top video at a glance without leaving the tab.",
    },
    {
      title: "Video viewer multiplier badge",
      detail:
        "While watching a single Reel or TikTok, see its exact multiple over the creator's median and its rank among their recent posts.",
    },
    {
      title: "100% local, zero account required",
      detail:
        "All free outlier badges, top-three highlights, and creator stats run locally inside Chrome from the page you are viewing and send nothing to ContHunt.",
    },
  ] as readonly ExtensionFeature[],
  accountFeatures: [
    {
      title: "One-click save to Inbox or boards",
      detail:
        "Send any Reel or TikTok straight into your ContHunt Inbox or a topic board. Instagram saves capture media loaded by your browser (0 fetch credits); TikTok saves cost 1 search credit and display the cost on the button before you click.",
    },
    {
      title: "Full AI video breakdown in the side panel",
      detail:
        "Open the Analysis tab for the opening hook, why the video worked, beat-by-beat timeline, and full transcript. Upfront credit cost is shown before running, and already-analyzed videos open free.",
    },
    {
      title: "Ask your saved board",
      detail:
        "Use the Ask tab to chat over any saved board and pull patterns, hook angles, or script ideas with citations back to the saved clips.",
    },
    {
      title: "Paced Instagram feed Collect",
      detail:
        "Run a paced Collect session from your Instagram Home or Reels feed to save videos as they play, with an upfront cost estimate before starting.",
    },
    {
      title: "Synced to ContHunt web and MCP",
      detail:
        "Every clip you save or analyze in Chrome syncs to your ContHunt workspace and is immediately queryable from Claude, Cursor, or Codex via the hosted MCP server.",
    },
  ] as readonly ExtensionFeature[],
  methodology: [
    "Settled median baseline: only videos older than 72 hours are included in the creator's median so brand-new uploads still gaining initial views do not drag the baseline down.",
    "Pinned videos excluded: pinned clips are excluded from the median calculation, outlier count, and posting-pace window so a creator's oldest viral pin does not distort recent performance.",
    "Outlier threshold: videos reaching 2x or more of the creator's settled median plays are marked as outliers, with exact multipliers displayed on the grid and viewer badge.",
    "No post-count paywall on the free lens: the local overlay calculates badges across the videos loaded on the profile grid without locking you behind a 25-post cap.",
  ] as readonly string[],
  screenshots: [
    {
      src: "/media/chrome-extension/screenshot-1-outliers.png",
      alt: "ContHunt Chrome Extension showing creator stats bar, Top 3 ranks, and 2x+ outlier badges on an Instagram Reels profile grid",
      caption: "Creator stats bar, Top 3 highlights, and 2x+ outlier multipliers overlaid directly on the profile grid.",
    },
    {
      src: "/media/chrome-extension/screenshot-2-badge.png",
      alt: "ContHunt Chrome Extension video viewer badge showing outlier multiplier and rank while watching a Reel",
      caption: "Video viewer badge showing exact multiple over the creator's settled median and rank among recent posts.",
    },
    {
      src: "/media/chrome-extension/screenshot-3-saved.png",
      alt: "ContHunt Chrome Extension side panel Saved tab showing saved Reels and TikToks organized into boards",
      caption: "Saved tab in the Chrome side panel to file winning clips into your Inbox or niche boards.",
    },
    {
      src: "/media/chrome-extension/screenshot-4-analysis.png",
      alt: "ContHunt Chrome Extension side panel Analysis tab showing hook breakdown, why it works, timeline, and transcript",
      caption: "Analysis tab displaying opening hook, why it works, timeline, and full transcript without switching tabs.",
    },
    {
      src: "/media/chrome-extension/screenshot-5-ask.png",
      alt: "ContHunt Chrome Extension side panel Ask tab chatting over a saved board with cited video evidence",
      caption: "Ask tab for chatting across a saved board to extract repeatable angles with video citations.",
    },
  ] as readonly ExtensionScreenshot[],
  permissions: [
    {
      title: "Free overlay sends nothing",
      detail:
        "Outlier badges, Top 3 highlights, and creator stats are computed entirely in your browser from the open Instagram or TikTok page. Nothing is transmitted until you sign in and click an action.",
    },
    {
      title: "Why webRequest is requested",
      detail:
        "On Instagram, the extension observes media URLs your browser already loaded while playing a video so Save can archive the clip for 0 fetch credits. It never modifies or blocks requests and never logs browsing history.",
    },
    {
      title: "Chrome Web Store Limited Use",
      detail:
        "Extension data is used only to deliver the actions you trigger (Save, Fetch, Analyze, Ask, Collect). ContHunt never sells extension data or uses it for advertising. Full details live in Section 9 of our Privacy Policy.",
    },
  ] as readonly ExtensionFeature[],
  faqs: [
    {
      question: "Is the ContHunt Chrome Extension free to use?",
      answer:
        "Yes. Outlier badges (2x+ median), Top 3 highlights, the creator stats bar, and the video viewer badge are completely free on Instagram Reels and TikTok with no ContHunt account required.",
    },
    {
      question: "Which platforms does the ContHunt Chrome Extension support?",
      answer:
        "The extension currently works on Instagram (Reels grids, profile pages, video viewer, and feed Collect) and TikTok (creator grids and video viewer). In the ContHunt web app and MCP server, you can also research YouTube Shorts alongside TikTok and Instagram Reels.",
    },
    {
      question: "How does ContHunt calculate outlier scores differently from raw view sorting?",
      answer:
        "ContHunt computes each creator's settled median plays from recent videos older than 72 hours and excludes pinned posts so old pins or brand-new uploads do not skew the baseline. Any video at 2x or higher than that settled median is flagged as an outlier.",
    },
    {
      question: "Does saving videos from the extension cost credits?",
      answer:
        "Saving an Instagram video your browser already played uses 0 fetch credits because the extension captures the loaded media URLs locally. Saving a TikTok video (or an unplayed Instagram video) uses 1 search credit, and full AI video analysis uses AI credits — exact credit cost is always shown on the button before you click, and already-analyzed videos reopen for free.",
    },
    {
      question: "How does the ContHunt Chrome Extension compare to SortFeed?",
      answer:
        "SortFeed focuses on sorting individual profile grids and exporting CSV/Google Sheets (with a 25-post cap on free usage and paid plans for full sorting/downloads). ContHunt gives you free local 2x+ outlier badges and creator stats on Instagram and TikTok without an account, then connects directly into AI hook breakdowns, shared boards, Deep Search across TikTok/Reels/Shorts, and hosted MCP for Claude or Cursor.",
    },
    {
      question: "Does the extension read my private Instagram or TikTok analytics or DMs?",
      answer:
        "No. The extension only reads the public video grid and video player currently open in your tab, and only sends a video to ContHunt when you sign in and click Save, Fetch, Analyze, Ask, or Collect.",
    },
  ] as readonly ExtensionFaq[],
} as const;
