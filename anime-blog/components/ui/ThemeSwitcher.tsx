"use client";

import { Check, Moon, Palette, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { palettes, themes, type PaletteId, type ThemeId } from "@/data/themes";

type Mode = "dark" | "light";

const themeDefaults: Record<ThemeId, PaletteId> = {
  "otaku-night": "neon",
  japanese: "ice-blue",
  galgame: "sakura-ink",
  anime: "black-gold",
  cyber: "deep-cyber"
};

export function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeId>("otaku-night");
  const [palette, setPalette] = useState<PaletteId>("neon");
  const [mode, setMode] = useState<Mode>("dark");

  useEffect(() => {
    const root = document.documentElement;
    setTheme((root.dataset.theme as ThemeId) ?? "otaku-night");
    setPalette((root.dataset.palette as PaletteId) ?? "neon");
    setMode((root.dataset.mode as Mode) ?? "dark");
  }, []);

  function applyPalette(value: PaletteId) {
    setPalette(value);
    document.documentElement.dataset.palette = value;
    localStorage.setItem("archive-palette", value);
  }

  function applyTheme(value: ThemeId) {
    setTheme(value);
    document.documentElement.dataset.theme = value;
    localStorage.setItem("archive-theme", value);
    applyPalette(themeDefaults[value]);
  }

  function toggleMode() {
    const next = mode === "dark" ? "light" : "dark";
    setMode(next);
    document.documentElement.dataset.mode = next;
    localStorage.setItem("archive-mode", next);
  }

  return (
    <div className="relative">
      <div className="theme-trigger">
        <button
          type="button"
          className="theme-trigger-button"
          onClick={toggleMode}
          aria-label={mode === "dark" ? "切换到浅色模式" : "切换到深色模式"}
        >
          {mode === "dark" ? <Moon size={15} /> : <Sun size={15} />}
        </button>
        <button
          type="button"
          className="theme-trigger-button is-accent"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label="打开主题设置"
        >
          <Palette size={15} />
        </button>
      </div>

      {open ? (
        <div className="theme-popover archive-panel-strong">
          <p className="archive-label">界面主题</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {themes.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`theme-option ${theme === item.id ? "is-active" : ""}`}
                onClick={() => applyTheme(item.id)}
              >
                <span>
                  <span className="block text-sm">{item.name}</span>
                  <span className="mt-0.5 block text-[10px] text-muted">{item.caption}</span>
                </span>
                {theme === item.id ? <Check size={14} className="text-accent" /> : null}
              </button>
            ))}
          </div>

          <p className="archive-label mt-5">强调配色</p>
          <div className="mt-2 grid gap-1">
            {palettes.map((item) => (
              <button
                key={item.id}
                type="button"
                className="palette-option"
                onClick={() => applyPalette(item.id)}
              >
                <span
                  className="size-3 rounded-sm ring-1 ring-white/20"
                  style={{ backgroundColor: item.color }}
                />
                <span className="flex-1">{item.name}</span>
                {palette === item.id ? <Check size={13} className="text-accent" /> : null}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
