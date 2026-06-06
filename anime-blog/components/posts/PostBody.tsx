import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { slugifyHeading } from "@/lib/content";

function textFromNode(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }

  if (Array.isArray(node)) {
    return node.map(textFromNode).join("");
  }

  if (node && typeof node === "object" && "props" in node) {
    return textFromNode(
      (node as { props?: { children?: ReactNode } }).props?.children
    );
  }

  return "";
}

function Heading({
  level,
  children
}: {
  level: 2 | 3;
  children: ReactNode;
}) {
  const id = slugifyHeading(textFromNode(children));
  const className = level === 2 ? "post-heading post-heading-2" : "post-heading post-heading-3";

  if (level === 2) {
    return (
      <h2 id={id} className={className}>
        <a href={`#${id}`}>{children}</a>
      </h2>
    );
  }

  return (
    <h3 id={id} className={className}>
      <a href={`#${id}`}>{children}</a>
    </h3>
  );
}

const components = {
  h1: ({ children }: { children?: ReactNode }) => (
    <h1 className="post-heading post-heading-1">{children}</h1>
  ),
  h2: ({ children }: { children?: ReactNode }) => (
    <Heading level={2}>{children}</Heading>
  ),
  h3: ({ children }: { children?: ReactNode }) => (
    <Heading level={3}>{children}</Heading>
  ),
  a: ({ href = "", children, ...props }: ComponentPropsWithoutRef<"a">) => {
    if (href.startsWith("/")) {
      return (
        <Link href={href} {...props}>
          {children}
        </Link>
      );
    }

    return (
      <a href={href} target="_blank" rel="noreferrer" {...props}>
        {children}
      </a>
    );
  }
};

export function PostBody({ source }: { source: string }) {
  const bodySource = source.replace(/^\s*#\s+.+\r?\n+/, "");

  return (
    <div className="post-body">
      <MDXRemote source={bodySource} components={components} />
    </div>
  );
}
