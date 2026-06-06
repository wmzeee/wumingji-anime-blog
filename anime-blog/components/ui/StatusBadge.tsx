export function StatusBadge({ children }: { children: string }) {
  return (
    <span className="status-badge px-2.5 py-1 text-[10px] tracking-[0.12em] text-accent">
      {children}
    </span>
  );
}
