import { ArrowRight, BookMarked } from "lucide-react";
import { PostCard } from "@/components/home/PostCard";
import type { PostSummary } from "@/lib/content-types";

export function RelatedPosts({ posts }: { posts: PostSummary[] }) {
  return (
    <section className="archive-panel mt-6 rounded-lg p-5 sm:p-7">
      <div className="flex items-center gap-3">
        <BookMarked size={19} className="text-accent" />
        <h2 className="font-display text-xl tracking-wider">相关档案</h2>
      </div>
      <div className="thin-divider my-5" />
      {posts.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <p className="flex items-center gap-2 text-sm text-muted">
          暂时没有相邻档案
          <ArrowRight size={14} />
        </p>
      )}
    </section>
  );
}
