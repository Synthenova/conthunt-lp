import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResourceArticle } from "@/components/pages/resources";
import { ArticleJsonLd } from "@/components/seo/article-json-ld";
import { getPost, getResourceSlugs } from "@/lib/blog/posts";
import { postSeoTitle } from "@/lib/blog/seo";
import { markdownAlternate } from "@/lib/seo/metadata";
import { DESCRIPTION_MAX, SITE_NAME, clamp } from "@/lib/seo/site";

type Props = { params: Promise<{ slug: string }> };

/** Only the Resources posts exist here. Legacy posts live at `/blog/<slug>` and 404 on this route. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getResourceSlugs().map((slug) => ({ slug }));
}

/**
 * <title>, og:title and twitter:title use the short search title (60 characters or fewer; see
 * `src/lib/blog/seo.ts`). The share image and its per-post alt text come from the sibling
 * `opengraph-image.tsx`, which is why no `images` are listed here.
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post || post.section !== "resources") notFound();
  const url = post.href;
  const title = postSeoTitle(post);
  const description = clamp(post.seoDescription ?? post.excerpt, DESCRIPTION_MAX);
  return {
    title: { absolute: title },
    description,
    alternates: markdownAlternate(url),
    authors: [{ name: post.author }],
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      locale: "en_US",
      title,
      description,
      url,
      publishedTime: post.date,
      modifiedTime: post.date,
      authors: [post.author],
      section: post.category,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post || post.section !== "resources") notFound();
  return (
    <>
      <ArticleJsonLd post={post} />
      <ResourceArticle slug={slug} />
    </>
  );
}
