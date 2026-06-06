import Link from "next/link";
import {
  Archive,
  BookOpenText,
  Boxes,
  Gamepad2,
  ImageIcon,
  LibraryBig,
  Music2,
  Power
} from "lucide-react";
import { AnimeMascot } from "@/components/home/AnimeMascot";
import { siteConfig } from "@/data/site";

const archiveMenu = [
  { href: "/posts", label: "开始阅读", hint: "POSTS", icon: BookOpenText },
  { href: "/novels", label: "继续阅读", hint: "NOVELS", icon: LibraryBig },
  { href: "/archive", label: "档案索引", hint: "ARCHIVE", icon: Archive },
  { href: "/projects", label: "项目存档", hint: "PROJECTS", icon: Boxes },
  { href: "/characters", label: "角色资料", hint: "CHARACTERS", icon: Gamepad2 },
  { href: "/artworks", label: "作品回廊", hint: "GALLERY", icon: ImageIcon },
  { href: "/music", label: "深夜音轨", hint: "MUSIC", icon: Music2 },
  { href: "/secret", label: "限制档案", hint: "SECRET", icon: Power }
];

export function HeroSection() {
  return (
    <section className="hero-stage">
      <div className="site-container hero-content">
        <div className="hero-copy fade-in">
          <div className="hero-system-line">
            <span className="hero-system-dot" />
            WUMINGJI ARCHIVE / ONLINE
          </div>
          <h1 className="hero-title">
            无名の幻想乡
          </h1>
          <p className="hero-intro">
            {siteConfig.subtitle}
          </p>
          <p className="hero-owner">
            <span>ARCHIVIST</span>
            {siteConfig.owner}
          </p>

          <div className="hero-menu" aria-label="幻想档案菜单">
            <div className="hero-menu-heading">
              <span>幻想档案库</span>
              <span>SELECT FILE</span>
            </div>
            <div className="hero-menu-grid">
              {archiveMenu.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Link key={item.href} href={item.href} className="hero-menu-item">
                    <span className="hero-menu-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Icon size={16} aria-hidden="true" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm tracking-[0.12em]">{item.label}</span>
                      <span className="block text-[9px] tracking-[0.2em] text-muted">{item.hint}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <div
          className="hero-mascot-visual"
          data-mascot-source="/images/mascot/wumingji-dark-generated.webp"
          data-live2d-slot="wumingji-live2d"
        >
          <div className="hero-mascot-image" role="img" aria-label="无名姬，幻想档案库的数据管理员" />
          <div className="hero-mascot-meta">
            <p className="archive-label">ARCHIVE ADMINISTRATOR</p>
            <div className="mt-2 flex items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl tracking-[0.16em]">无名姬</h2>
                <p className="mt-1 text-xs tracking-[0.16em] text-accent">
                  WUMINGJI / 数据之影
                </p>
              </div>
              <span className="status-signal">ONLINE</span>
            </div>
          </div>
          <AnimeMascot />
        </div>
      </div>
    </section>
  );
}
