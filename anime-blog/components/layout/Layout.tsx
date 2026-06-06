import type { ReactNode } from "react";
import { BackToTop } from "@/components/ui/BackToTop";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AnimeMascot } from "@/components/home/AnimeMascot";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <AnimeMascot compact />
      <BackToTop />
    </>
  );
}
