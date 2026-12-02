/**
 * schema.org JSON-LD builders (plain objects; render them with <JsonLd> from `@/components/seo/json-ld`).
 *
 * Truthfulness rules for this file:
 * - Facts come from the site's own copy and data modules (plans.ts for offers). Nothing is invented.
 * - No aggregateRating or review markup: the testimonials are unverified (OWNER_DECISIONS C3).
 * - `sameAs` lists only profiles checked on 6 November 2026: x.com/conthunt and
 *   github.com/Synthenova/conthunt-mcp. The guessed URLs in `links.ts` stay out.
 * - No contactPoint or email: the support address is also marked `// verify`.
 *
 * Pure module with no `server-only` import, so it can be unit-checked from a script.
 */
import { PLANS, TRIAL_DAYS } from "@/components/sections/pricing/plans";
import type { PostSummary } from "@/lib/blog/types";
import { DOCS_URL, MCP_SERVER_URL, ROUTES } from "@/lib/links";
import { DEFAULT_OG_IMAGE, PRODUCT_SUMMARY, SITE_NAME, SITE_URL, absoluteUrl } from "./site";
import { HOME_DEEPDIVE_VIDEO, getVideoForPath, type SiteVideoAsset } from "./videos";

export type JsonLdNode = Record<string, unknown>;

/** Stable @id values so nodes on one page reference each other instead of repeating. */
export const IDS = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  software: `${SITE_URL}/#software`,
  blog: `${SITE_URL}/resources#blog`,
} as const;

/** Profiles that resolved to this product on 6 November 2026. */
const ORGANIZATION_SAME_AS = [
  "https://x.com/conthunt",
  "https://github.com/Synthenova/conthunt-mcp",
] as const;

/** Wraps nodes in one `@graph` document. */
export const graph = (...nodes: JsonLdNode[]): JsonLdNode => ({ "@context": "https://schema.org", "@graph": nodes });

/* ------------------------------------------------------------ organization */

export function organizationNode(): JsonLdNode {
  return {
    "@type": "Organization",
    "@id": IDS.organization,
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/brand/icon-ink.png"),
      width: 800,
      height: 800,
    },
    description: PRODUCT_SUMMARY,
    sameAs: [...ORGANIZATION_SAME_AS],
  };
}

export function websiteNode(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": IDS.website,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "en",
    publisher: { "@id": IDS.organization },
  };
}

/* ------------------------------------------------------ software application */

/** One Offer per plan and billing period, from `plans.ts` so the markup always matches the pricing page. */
function planOffers(): JsonLdNode[] {
  const pricingUrl = absoluteUrl(ROUTES.pricing);
  return PLANS.flatMap((plan): JsonLdNode[] => {
    const trial = ` Starts with a ${TRIAL_DAYS}-day free trial.`;
    const base = {
      "@type": "Offer",
      url: pricingUrl,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    };
    return [
      {
        ...base,
        name: `${plan.name} plan, billed monthly`,
        description: `${plan.blurb}${trial}`,
        price: plan.price.monthly,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: plan.price.monthly,
          priceCurrency: "USD",
          billingDuration: "P1M",
          unitCode: "MON",
        },
      },
      {
        ...base,
        name: `${plan.name} plan, billed yearly`,
        description: `${plan.blurb}${trial}`,
        price: plan.price.yearly * 12,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: plan.price.yearly * 12,
          priceCurrency: "USD",
          billingDuration: "P1Y",
          unitCode: "ANN",
        },
      },
    ];
  });
}

export function softwareApplicationNode(): JsonLdNode {
  return {
    "@type": "SoftwareApplication",
    "@id": IDS.software,
    name: SITE_NAME,
    url: SITE_URL,
    description: PRODUCT_SUMMARY,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Short-form video research",
    operatingSystem: "Web",
    inLanguage: "en",
    image: absoluteUrl(DEFAULT_OG_IMAGE.url),
    softwareHelp: { "@type": "CreativeWork", url: DOCS_URL },
    publisher: { "@id": IDS.organization },
    featureList: [
      "Deep Search: one question, 500 to 1,000 videos analyzed in under five minutes",
      "Coverage of TikTok, Instagram Reels and YouTube Shorts",
      "AI video analysis: hook, content, audience and virality concept",
      "Ranked results scored for relevance to your question",
      "AI boards to save and organize research",
      "Public Viral Now boards across 20 niches",
      "Account and video tracking",
      `MCP server for AI agents (${MCP_SERVER_URL})`,
    ],
    offers: planOffers(),
  };
}

export function videoObjectNode(video: SiteVideoAsset): JsonLdNode {
  const pageUrl = absoluteUrl(video.pagePath);
  return {
    "@type": "VideoObject",
    "@id": `${pageUrl}#video-${video.id}`,
    name: video.name,
    description: video.description,
    thumbnailUrl: [absoluteUrl(video.thumbnailPath)],
    uploadDate: video.uploadDate,
    duration: video.duration,
    contentUrl: absoluteUrl(video.contentPath),
    embedUrl: `${pageUrl}#video-${video.id}`,
    width: video.width,
    height: video.height,
    inLanguage: "en",
    isFamilyFriendly: true,
    publisher: { "@id": IDS.organization },
    transcript: video.transcript,
    ...(video.clips?.length
      ? {
          hasPart: video.clips.map((clip) => ({
            "@type": "Clip",
            name: clip.name,
            startOffset: clip.startOffset,
            endOffset: clip.endOffset,
            url: `${pageUrl}#video-${video.id}&t=${clip.startOffset}`,
          })),
        }
      : {}),
  };
}

/** Home page graph: Organization + WebSite + SoftwareApplication + Deep Dive VideoObject. */
export const homeGraph = (): JsonLdNode =>
  graph(organizationNode(), websiteNode(), softwareApplicationNode(), videoObjectNode(HOME_DEEPDIVE_VIDEO));

/* --------------------------------------------------------------- breadcrumbs */

export interface Crumb {
  name: string;
  /** Site path or absolute URL. */
  path: string;
}

export function breadcrumbNode(crumbs: Crumb[], id?: string): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    ...(id ? { "@id": id } : {}),
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

/* --------------------------------------------------------------------- blog */

const BLOG_NAME = `${SITE_NAME} Resources`;

/** Small inline reference to the Blog, so an article graph never points at a node that is not in it. */
const blogRef = (): JsonLdNode => ({
  "@type": "Blog",
  "@id": IDS.blog,
  name: BLOG_NAME,
  url: absoluteUrl(ROUTES.resources),
});

const wordCount = (text: string): number => (text.trim() ? text.trim().split(/\s+/).length : 0);

/** Fields of a post the schema needs; `body` is optional so list pages can reuse the builder. */
type PostForSchema = PostSummary & { body?: string };

export function blogPostingNode(post: PostForSchema): JsonLdNode {
  const url = absoluteUrl(post.href);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.excerpt,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: [absoluteUrl(post.cover.plate1600)],
    datePublished: post.date,
    dateModified: post.updated,
    author: {
      "@type": "Organization",
      name: post.author,
      url: SITE_URL,
      sameAs: [...ORGANIZATION_SAME_AS],
    },
    publisher: organizationNode(),
    articleSection: post.category,
    timeRequired: `PT${post.readingMinutes}M`,
    ...(post.body ? { wordCount: wordCount(post.body) } : {}),
    inLanguage: "en",
    isPartOf: blogRef(),
  };
}

/** BlogPosting + BreadcrumbList (Home > Resources > article). */
export function articleGraph(post: PostForSchema): JsonLdNode {
  const url = absoluteUrl(post.href);
  const video = getVideoForPath(post.href);
  const nodes: JsonLdNode[] = [
    blogPostingNode(post),
    breadcrumbNode(
      [
        { name: "Home", path: ROUTES.home },
        { name: "Resources", path: ROUTES.resources },
        { name: post.title, path: post.href },
      ],
      `${url}#breadcrumb`,
    ),
  ];
  if (video) nodes.push(videoObjectNode(video));
  const faqs = post.body ? extractBodyFaqs(post.body) : [];
  if (faqs.length >= 2) {
    nodes.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    });
  }
  return graph(...nodes);
}

/** Markdown inline syntax to plain text: links keep their label, emphasis and code marks are dropped. */
function markdownToPlainText(md: string): string {
  return md
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/(\*\*|__)(.+?)\1/g, "$2")
    .replace(/(\*|_)(.+?)\1/g, "$2")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * The visible FAQ of an article: the `## Frequently asked questions` (or `## FAQ`) section, one
 * `### Question?` heading per question and the text under it as the answer. The section ends at the
 * next `##` heading. Only headings that end in "?" count, so the schema mirrors what readers see.
 */
export function extractBodyFaqs(body: string): { question: string; answer: string }[] {
  const lines = body.split("\n");
  const start = lines.findIndex((l) => /^##\s+(frequently asked questions|faqs?)\s*$/i.test(l.trim()));
  if (start === -1) return [];
  const faqs: { question: string; answer: string }[] = [];
  let current: { question: string; answer: string[] } | null = null;
  const flush = () => {
    if (!current) return;
    const answer = markdownToPlainText(current.answer.join(" "));
    if (current.question.endsWith("?") && answer) faqs.push({ question: current.question, answer });
    current = null;
  };
  for (const line of lines.slice(start + 1)) {
    if (/^##\s/.test(line) || /^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) break;
    const q = /^###\s+(.+?)\s*$/.exec(line);
    if (q) {
      flush();
      current = { question: markdownToPlainText(q[1]), answer: [] };
    } else if (current) {
      current.answer.push(line);
    }
  }
  flush();
  return faqs;
}

/** /resources: CollectionPage with an ItemList of articles, the Blog, the publisher and a breadcrumb. */
export function resourcesGraph(posts: PostSummary[]): JsonLdNode {
  const url = absoluteUrl(ROUTES.resources);
  const description =
    "Playbooks, guides and research on short-form video, hooks, formats and virality, from the team behind ContHunt Deep Search.";
  return graph(
    {
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      name: BLOG_NAME,
      description,
      url,
      inLanguage: "en",
      isPartOf: { "@id": IDS.website },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: posts.length,
        itemListElement: posts.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: absoluteUrl(p.href),
          name: p.title,
        })),
      },
    },
    { ...blogRef(), description, inLanguage: "en", publisher: { "@id": IDS.organization } },
    organizationNode(),
    websiteNode(),
    breadcrumbNode(
      [
        { name: "Home", path: ROUTES.home },
        { name: "Resources", path: ROUTES.resources },
      ],
      `${url}#breadcrumb`,
    ),
  );
}

/** /pricing. The heading, the intro line, and the plan offers from plans.ts. No rating. */
export function pricingGraph(): JsonLdNode {
  const url = absoluteUrl(ROUTES.pricing);
  const description = "Three plans, each with a 1-week free trial. And a calculator that turns Deep Searches into hours back.";
  return graph(
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      name: "Pay for the research, keep the hours.",
      description,
      url,
      inLanguage: "en",
      isPartOf: { "@id": IDS.website },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      mainEntity: { "@id": `${url}#offers` },
    },
    {
      "@type": "OfferCatalog",
      "@id": `${url}#offers`,
      name: "ContHunt plans",
      url,
      itemListElement: planOffers(),
    },
    organizationNode(),
    websiteNode(),
    breadcrumbNode(
      [
        { name: "Home", path: ROUTES.home },
        { name: "Pricing", path: ROUTES.pricing },
      ],
      `${url}#breadcrumb`,
    ),
  );
}

export interface ViralNowNicheForSchema {
  name: string;
  slug: string;
}

export interface ViralNowVideoForSchema {
  rank: number;
  title: string;
  url: string;
  platform: string;
  creator: string;
}

/** /viral-now. The heading and the niche names on the page. No view counts and no rating. */
export function viralNowGraph(description: string, niches: ViralNowNicheForSchema[]): JsonLdNode {
  const url = absoluteUrl(ROUTES.viralNow);
  return graph(
    {
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      name: "Viral now.",
      description,
      url,
      inLanguage: "en",
      isPartOf: { "@id": IDS.website },
      publisher: { "@id": IDS.organization },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      mainEntity: {
        "@type": "ItemList",
        name: "Viral Now niches",
        numberOfItems: niches.length,
        itemListElement: niches.map((niche, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: niche.name,
        })),
      },
    },
    organizationNode(),
    websiteNode(),
    breadcrumbNode(
      [
        { name: "Home", path: ROUTES.home },
        { name: "Viral Now", path: ROUTES.viralNow },
      ],
      `${url}#breadcrumb`,
    ),
  );
}

/** One `/viral-now/[slug]` page. The list is the videos in the HTML. No view counts and no rating. */
export function viralNowNicheGraph(args: {
  name: string;
  slug: string;
  description: string;
  videos: ViralNowVideoForSchema[];
}): JsonLdNode {
  const path = `${ROUTES.viralNow}/${args.slug}`;
  const url = absoluteUrl(path);
  return graph(
    {
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      name: `${args.name} short-form videos`,
      description: args.description,
      url,
      inLanguage: "en",
      isPartOf: { "@id": IDS.website },
      publisher: { "@id": IDS.organization },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      mainEntity: {
        "@type": "ItemList",
        name: `${args.name} short-form videos`,
        numberOfItems: args.videos.length,
        itemListElement: args.videos.map((video) => ({
          "@type": "ListItem",
          position: video.rank,
          name: video.title,
          url: video.url,
          description: `${video.creator} on ${video.platform}`,
        })),
      },
    },
    organizationNode(),
    websiteNode(),
    breadcrumbNode(
      [
        { name: "Home", path: ROUTES.home },
        { name: "Viral Now", path: ROUTES.viralNow },
        { name: args.name, path },
      ],
      `${url}#breadcrumb`,
    ),
  );
}

/* ------------------------------------------------------------------- tools */

export interface ToolFaqForSchema {
  question: string;
  answer: string;
}

/** /tools hub page graph. */
export function toolsHubGraph(tools: { name: string; path: string; description: string }[]): JsonLdNode {
  const url = absoluteUrl(ROUTES.tools);
  return graph(
    {
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      name: "Free Creator Tools",
      description:
        "Free, instant short-form video calculators for TikTok and Instagram Reels, benchmarked against ContHunt's public Viral Now dataset.",
      url,
      inLanguage: "en",
      isPartOf: { "@id": IDS.website },
      publisher: { "@id": IDS.organization },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: tools.length,
        itemListElement: tools.map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: tool.name,
          url: absoluteUrl(tool.path),
          description: tool.description,
        })),
      },
    },
    organizationNode(),
    websiteNode(),
    breadcrumbNode(
      [
        { name: "Home", path: ROUTES.home },
        { name: "Tools", path: ROUTES.tools },
      ],
      `${url}#breadcrumb`,
    ),
  );
}

/** Individual free calculator page graph: WebApplication + FAQPage + BreadcrumbList. No fake ratings. */
export function calculatorToolGraph(args: {
  name: string;
  path: string;
  description: string;
  featureList: string[];
  faqs: ToolFaqForSchema[];
}): JsonLdNode {
  const url = absoluteUrl(args.path);
  return graph(
    {
      "@type": "WebApplication",
      "@id": `${url}#webapp`,
      name: args.name,
      url,
      description: args.description,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      inLanguage: "en",
      publisher: { "@id": IDS.organization },
      featureList: args.featureList,
      offers: {
        "@type": "Offer",
        price: 0,
        priceCurrency: "USD",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: args.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
    organizationNode(),
    websiteNode(),
    breadcrumbNode(
      [
        { name: "Home", path: ROUTES.home },
        { name: "Tools", path: ROUTES.tools },
        { name: args.name, path: args.path },
      ],
      `${url}#breadcrumb`,
    ),
  );
}
