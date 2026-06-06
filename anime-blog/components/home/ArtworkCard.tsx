import Image from "next/image";
import Link from "next/link";
import type { ArtworkSummary } from "@/lib/content-types";

export function ArtworkCard({ artwork }: { artwork: ArtworkSummary }) {
  return (
    <Link
      href={`/artworks/${artwork.slug}`}
      className="archive-card hover-lift group overflow-hidden"
    >
      <div className="image-tint relative aspect-[4/3]">
        <Image
          src={artwork.image}
          alt={artwork.title}
          fill
          sizes="(max-width: 640px) 100vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 z-10 p-4">
          <h3 className="font-display tracking-wider text-white">{artwork.title}</h3>
          <p className="mt-1 text-[11px] text-white/55">{artwork.model}</p>
        </div>
      </div>
    </Link>
  );
}
