"use client";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export function BackButton() {
  const router = useRouter();
  return <button type="button" onClick={() => router.back()} className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent"><ArrowLeft size={15} /> 返回上一页</button>;
}
