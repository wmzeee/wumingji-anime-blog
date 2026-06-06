import type { Metadata } from "next";
import { MessagesSquare } from "lucide-react";
import { GuestbookPlaceholder } from "@/components/guestbook/GuestbookPlaceholder";
import { PageHeader } from "@/components/shared/PageHeader";
export const metadata: Metadata = { title: "留言板" };
export default function GuestbookPage() { return <div className="site-container min-h-[80vh] pb-20 pt-28 sm:pt-32"><PageHeader title="留言板" code="GUESTBOOK" icon={MessagesSquare} description="可以路过，可以留下几句话。第一版仅展示静态样本，不会保存或提交任何输入。" /><main className="mt-6"><GuestbookPlaceholder /></main></div>; }
