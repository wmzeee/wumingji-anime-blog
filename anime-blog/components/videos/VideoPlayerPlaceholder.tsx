import Image from "next/image";
import { Film, Play, Volume2 } from "lucide-react";

export function VideoPlayerPlaceholder({
  cover,
  title,
  video
}: {
  cover: string;
  title: string;
  video?: string;
}) {
  if (video) {
    return (
      <video
        className="aspect-video w-full rounded-lg border border-archive bg-black"
        controls
        poster={cover}
        preload="metadata"
      >
        <source src={video} />
      </video>
    );
  }

  return (
    <div className="image-tint relative aspect-video overflow-hidden rounded-lg border border-archive">
      <Image
        src={cover}
        alt={title}
        fill
        loading="eager"
        sizes="(max-width: 1440px) 100vw, 1100px"
        className="object-cover"
      />
      <div className="absolute inset-0 z-10 bg-black/35" />
      <div className="absolute inset-0 z-20 grid place-items-center text-center">
        <div>
          <span className="mx-auto grid size-20 place-items-center rounded-full border border-white/35 bg-black/50 text-white backdrop-blur-md">
            <Play size={30} fill="currentColor" />
          </span>
          <p className="font-display mt-5 text-lg tracking-wider text-white">
            播放器占位
          </p>
          <p className="mt-2 flex items-center justify-center gap-2 text-xs text-white/65">
            <Volume2 size={13} />
            尚未绑定本地视频文件
          </p>
        </div>
      </div>
      <span className="absolute left-4 top-4 z-20 flex items-center gap-2 rounded-md bg-black/45 px-3 py-1.5 text-xs text-white/70 backdrop-blur-sm">
        <Film size={13} />
        VIDEO ARCHIVE
      </span>
    </div>
  );
}
