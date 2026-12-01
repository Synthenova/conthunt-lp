import { GrowthPage } from "@/components/growth/GrowthPage";
import { AccountAnalyzer } from "@/components/growth/AccountAnalyzer";
import { getPublicCreatorsDirectory, getPublicHooksData } from "@/lib/growth/viral-data";
import { pageMetadata } from "@/lib/growth/metadata";

const description = "Analyze YouTube Shorts channel metrics by entering recent Shorts or browsing ContHunt's dated snapshot of selected breakout Shorts creators.";
export const metadata = pageMetadata({ title: "YouTube Shorts account analyzer", description, path: "/analyze-youtube-shorts-account" });
export default function Page() {
  const creators = getPublicCreatorsDirectory()
    .filter((c) => c.indexable && c.platforms.includes("youtube"))
    .map((c) => ({
      handle: c.handle,
      platforms: c.platforms,
      videoCount: c.videoCount,
      medianViews: c.medianViews,
      bestVideo: {
        url: c.bestVideo.url,
        title: c.bestVideo.title,
        metrics: { views: c.bestVideo.metrics.views, likes: c.bestVideo.metrics.likes },
      },
      indexable: c.indexable,
    }));
  return <GrowthPage title="YouTube Shorts account analyzer" description={description}>
    <p className="text-sm text-ink-2">The public snapshot was generated {getPublicHooksData().snapshotDate.slice(0,10)}; it is limited and is not a live account lookup. If an account is absent, enter three to five recent posts manually. The sample contains selected breakout videos and is not representative of all posts.</p>
    <AccountAnalyzer platform="youtube" indexedCreators={creators}/>
  </GrowthPage>;
}
