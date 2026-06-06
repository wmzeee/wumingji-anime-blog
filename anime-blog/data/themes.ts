export const themes = [
  { id: "otaku-night", name: "宅房夜色", caption: "深紫蓝 · 私人档案室" },
  { id: "japanese", name: "冷白档案", caption: "灰白蓝 · 清冷资料库" },
  { id: "galgame", name: "樱粉备份", caption: "柔白粉 · 私密存档点" },
  { id: "anime", name: "黑金夜灯", caption: "暖黑金 · 深夜工作台" },
  { id: "cyber", name: "赛博档案", caption: "深蓝青紫 · 数据终端" }
] as const;

export const palettes = [
  { id: "sakura-ink", name: "樱花粉 + 墨绿色", color: "#e7a5ba" },
  { id: "neon", name: "蓝紫霓虹", color: "#8b7cff" },
  { id: "black-gold", name: "黑金", color: "#cba866" },
  { id: "ice-blue", name: "白蓝清冷", color: "#86bde7" },
  { id: "red-black", name: "红黑压迫", color: "#d75767" },
  { id: "cream", name: "奶油萌系", color: "#e7b890" },
  { id: "deep-cyber", name: "深蓝赛博", color: "#4b8dff" }
] as const;

export type ThemeId = (typeof themes)[number]["id"];
export type PaletteId = (typeof palettes)[number]["id"];
