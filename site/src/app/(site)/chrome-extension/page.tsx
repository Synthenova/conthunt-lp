import Image from "next/image";
import Link from "next/link";
import { GrowthPage } from "@/components/growth/GrowthPage";
import { Faq, LinkList } from "@/components/growth/Editorial";
import { JsonLd } from "@/components/seo/json-ld";
import { CHROME_EXTENSION_PAGE } from "@/content/chrome-extension";
import { breadcrumbNode } from "@/lib/growth/schema";
import { pageMetadata } from "@/lib/seo/metadata";
import { IDS, graph } from "@/lib/seo/schema";
import { absoluteUrl, SITE_NAME } from "@/lib/seo/site";

export const metadata = pageMetadata({
  title: CHROME_EXTENSION_PAGE.seoTitle,
  description: CHROME_EXTENSION_PAGE.metaDescription,
  path: CHROME_EXTENSION_PAGE.path,
});

export default function ChromeExtensionPage() {
  const url = absoluteUrl(CHROME_EXTENSION_PAGE.path);

  const schema = graph(
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: CHROME_EXTENSION_PAGE.h1,
      description: CHROME_EXTENSION_PAGE.metaDescription,
      isPartOf: { "@id": IDS.website },
      publisher: { "@id": IDS.organization },
    },
    breadcrumbNode([
      { name: "Home", path: "/" },
      { name: "Chrome Extension", path: CHROME_EXTENSION_PAGE.path },
    ]),
    {
      "@type": "SoftwareApplication",
      "@id": `${url}#software`,
      name: "ContHunt Chrome Extension",
      applicationCategory: "BrowserApplication",
      operatingSystem: "Chrome",
      softwareVersion: CHROME_EXTENSION_PAGE.version,
      url,
      installUrl: CHROME_EXTENSION_PAGE.installUrl,
      downloadUrl: CHROME_EXTENSION_PAGE.installUrl,
      description: CHROME_EXTENSION_PAGE.metaDescription,
      screenshot: CHROME_EXTENSION_PAGE.screenshots.map((s) => absoluteUrl(s.src)),
      featureList: [
        "Free local 2x+ outlier badges on Instagram Reels and TikTok",
        "Top 3 video highlights and creator stats bar (median plays, outlier count, posts/day)",
        "Video viewer multiplier badge and recent-post rank",
        "One-click save to ContHunt Inbox or boards",
        "AI hook, why-it-works, timeline, and transcript breakdown in the Chrome side panel",
        "Ask chat over saved boards with video citations and MCP sync",
      ],
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: CHROME_EXTENSION_PAGE.installUrl,
        description:
          "Free local outlier lens on Instagram Reels and TikTok with no account required; optional ContHunt account for saving, AI analysis, and board chat.",
      },
      publisher: { "@id": IDS.organization, name: SITE_NAME },
    },
  );

  return (
    <GrowthPage title={CHROME_EXTENSION_PAGE.h1} description={CHROME_EXTENSION_PAGE.subtitle}>
      <JsonLd data={schema} />

      <div className="flex flex-wrap items-center gap-3">
        <a
          href={CHROME_EXTENSION_PAGE.installUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition hover:opacity-90"
        >
          Add to Chrome — Free
        </a>
        <Link
          href="/compare/conthunt-vs-sortfeed"
          className="inline-flex items-center justify-center rounded-full border border-hairline px-5 py-3 text-sm font-medium text-ink transition hover:border-ink"
        >
          Compare ContHunt vs SortFeed
        </Link>
        <span className="text-sm text-ink-2">
          v{CHROME_EXTENSION_PAGE.version} · Instagram Reels &amp; TikTok · No account needed for outlier lens
        </span>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-medium">Free in your browser — no account required</h2>
        <p className="text-ink-2">
          Install the extension and open any public Instagram Reels or TikTok profile. The outlier lens runs locally in
          Chrome and sends zero data to ContHunt.
        </p>
        <ul className="grid gap-4 sm:grid-cols-2">
          {CHROME_EXTENSION_PAGE.freeFeatures.map((item) => (
            <li key={item.title} className="rounded-card border border-hairline bg-paper p-5">
              <h3 className="font-medium">{item.title}</h3>
              <p className="mt-2 text-sm text-ink-2">{item.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-medium">Unlock deeper research with a ContHunt account</h2>
        <p className="text-ink-2">
          When you want to move from spotting an outlier to understanding why its hook worked — and reusing those
          patterns in scripts or AI agents — sign in from the Chrome side panel.
        </p>
        <ul className="grid gap-4 sm:grid-cols-2">
          {CHROME_EXTENSION_PAGE.accountFeatures.map((item) => (
            <li key={item.title} className="rounded-card border border-hairline bg-paper p-5">
              <h3 className="font-medium">{item.title}</h3>
              <p className="mt-2 text-sm text-ink-2">{item.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-medium">See the extension in action</h2>
        <div className="grid gap-6">
          {CHROME_EXTENSION_PAGE.screenshots.map((shot, idx) => (
            <figure key={shot.src} className="overflow-hidden rounded-card border border-hairline bg-paper">
              <Image
                src={shot.src}
                alt={shot.alt}
                width={1280}
                height={800}
                priority={idx === 0}
                className="h-auto w-full"
              />
              <figcaption className="border-t border-hairline px-5 py-3 text-sm text-ink-2">
                {shot.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-medium">How outlier scoring works</h2>
        <p className="text-ink-2">
          Raw view sorting surfaces a creator&apos;s oldest viral post or pinned clip. ContHunt computes a clean recent
          baseline so genuine format outliers stand out immediately:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-ink-2">
          {CHROME_EXTENSION_PAGE.methodology.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-medium">Permissions and privacy</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {CHROME_EXTENSION_PAGE.permissions.map((item) => (
            <div key={item.title} className="rounded-card border border-hairline bg-paper p-5">
              <h3 className="font-medium">{item.title}</h3>
              <p className="mt-2 text-sm text-ink-2">{item.detail}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-ink-2">
          Read the full technical disclosure in{" "}
          <a href="/privacy#9-conthunt-chrome-extension" className="underline underline-offset-4">
            Section 9 of the ContHunt Privacy Policy
          </a>
          .
        </p>
      </section>

      <Faq items={CHROME_EXTENSION_PAGE.faqs} />

      <section className="space-y-4">
        <h2 className="text-2xl font-medium">Related guides and comparisons</h2>
        <LinkList
          items={[
            {
              href: "/compare/conthunt-vs-sortfeed",
              label: "ContHunt vs SortFeed",
              description: "Side-by-side comparison of free outlier caps, exports, AI hook breakdowns, and MCP access.",
            },
            {
              href: "/compare/conthunt-vs-snowball",
              label: "ContHunt vs Snowball",
              description: "Compare cross-platform Reels + TikTok research and MCP against TikTok-only Snowchat.",
            },
            {
              href: "/blog/best-instagram-reels-tiktok-outlier-chrome-extensions",
              label: "Best Instagram Reels & TikTok Outlier Chrome Extensions",
              description: "Honest 2026 review of ContHunt, SortFeed, SortBuddy, ViewRank, Outliers, Rank Kiwi, and Snowball.",
            },
            {
              href: "/pricing",
              label: "ContHunt plans & pricing",
              description: "See credit allowances for AI video analysis, Deep Search, competitor tracking, and hosted MCP.",
            },
          ]}
        />
      </section>
    </GrowthPage>
  );
}
