import { cn } from "@/lib/cn";
import type { SiteVideoAsset } from "@/lib/seo/videos";

export function ProductVideoEmbed({ video, className }: { video: SiteVideoAsset; className?: string }) {
  return (
    <figure
      id={`video-${video.id}`}
      className={cn(
        "my-8 rounded-card border border-hairline bg-surface p-4 sm:p-5",
        className,
      )}
    >
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <figcaption className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
          {video.name}
        </figcaption>
        <span className="shrink-0 font-mono text-[11px] uppercase tabular-nums text-ink-2/75">
          0:{String(video.durationSeconds).padStart(2, "0")} silent walkthrough
        </span>
      </div>
      <div className="relative aspect-video overflow-hidden rounded-[12px] bg-paper shadow-[0_0_0_1px_rgba(0,0,0,0.06)]">
        <video
          controls
          muted
          playsInline
          preload="none"
          poster={video.thumbnailPath}
          width={video.width}
          height={video.height}
          disablePictureInPicture
          aria-label={video.name}
          className="absolute inset-0 size-full object-cover"
        >
          {video.mobileContentPath && (
            <source media="(max-width: 767px)" src={video.mobileContentPath} type="video/mp4" />
          )}
          <source src={video.contentPath} type="video/mp4" />
        </video>
      </div>
      <details className="mt-3 rounded-[10px] border border-hairline/80 bg-paper px-3.5 py-2.5 text-[14px] text-ink-2">
        <summary className="cursor-pointer select-none font-medium text-ink">
          Read video walkthrough transcript
        </summary>
        <p className="mt-2 leading-relaxed text-ink-2/90">{video.transcript}</p>
      </details>
    </figure>
  );
}
