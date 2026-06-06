import Link from "next/link";

export function TagBadge({
  children,
  href
}: {
  children: string;
  href?: string;
}) {
  const className =
    "tag-badge inline-flex items-center px-2.5 py-1 text-[10px] tracking-[0.12em] text-accent";

  return href ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <span className={className}>{children}</span>
  );
}
