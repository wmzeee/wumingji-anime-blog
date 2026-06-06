import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";

const components = {
  h1: ({ children }: { children?: ReactNode }) => (
    <h1 className="chapter-body-heading">{children}</h1>
  ),
  h2: ({ children }: { children?: ReactNode }) => (
    <h2 className="chapter-body-heading">{children}</h2>
  ),
  a: ({ href = "", children, ...props }: ComponentPropsWithoutRef<"a">) =>
    href.startsWith("/") ? (
      <Link href={href} {...props}>
        {children}
      </Link>
    ) : (
      <a href={href} target="_blank" rel="noreferrer" {...props}>
        {children}
      </a>
    )
};

export function ChapterBody({ source }: { source: string }) {
  const bodySource = source.replace(/^\s*#\s+.+\r?\n+/, "");

  return (
    <div className="chapter-body">
      <MDXRemote source={bodySource} components={components} />
    </div>
  );
}
