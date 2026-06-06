import type { MetadataRoute } from "next";
import {
  getArtworks,
  getChapters,
  getCharacters,
  getNovels,
  getPosts,
  getPrompts,
  getTagDefinitions,
  getVideos,
  getWorlds
} from "@/lib/content";
import { getSiteUrl } from "@/lib/site-url";

const staticRoutes = [
  "",
  "/posts",
  "/novels",
  "/artworks",
  "/videos",
  "/characters",
  "/worlds",
  "/projects",
  "/about",
  "/guestbook",
  "/links",
  "/timeline",
  "/archive",
  "/tags",
  "/search",
  "/music",
  "/favorites",
  "/tools"
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const toEntry = (
    pathname: string,
    lastModified?: string,
    priority = 0.6
  ): MetadataRoute.Sitemap[number] => ({
    url: `${siteUrl}${pathname}`,
    lastModified: lastModified ? new Date(lastModified) : undefined,
    changeFrequency: "weekly",
    priority
  });

  return [
    ...staticRoutes.map((route) => toEntry(route, undefined, route ? 0.7 : 1)),
    ...getPosts().map((post) =>
      toEntry(`/posts/${post.data.slug}`, post.data.updatedAt ?? post.data.date, 0.8)
    ),
    ...getNovels().map((novel) =>
      toEntry(`/novels/${novel.data.slug}`, novel.data.updatedAt, 0.8)
    ),
    ...getChapters().map((chapter) =>
      toEntry(
        `/novels/${chapter.data.novelSlug}/${chapter.data.slug}`,
        chapter.data.date,
        0.7
      )
    ),
    ...getArtworks().map((artwork) =>
      toEntry(`/artworks/${artwork.slug}`, artwork.date, 0.7)
    ),
    ...getVideos().map((video) =>
      toEntry(`/videos/${video.slug}`, video.date, 0.7)
    ),
    ...getCharacters().map((character) =>
      toEntry(
        `/characters/${character.data.slug}`,
        character.data.updatedAt,
        0.7
      )
    ),
    ...getWorlds().map((world) =>
      toEntry(`/worlds/${world.data.slug}`, world.data.updatedAt, 0.7)
    ),
    ...getPrompts().map((prompt) =>
      toEntry(`/tools/prompts/${prompt.data.slug}`, prompt.data.date, 0.5)
    ),
    ...getTagDefinitions().map((tag) =>
      toEntry(`/tags/${tag.slug}`, undefined, 0.4)
    )
  ];
}
