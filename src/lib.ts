export const SECTIONS = {
  earnings: { name: "Earnings Calls", path: "/earnings/" },
  trade: { name: "Around the Trade", path: "/trade/" },
  technology: { name: "Technology", path: "/technology/" },
  game: { name: "Games", path: "/games/" },
} as const;
export type Kind = keyof typeof SECTIONS;
export const SEGMENTS: Record<string, string> = { all: "Across the trade", hardware: "Hardware", paint: "Paint", "farm-feed": "Farm & feed", lbm: "Lumber & building", garden: "Garden", flooring: "Flooring" };
export const fmt = (d: Date) => d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
export const slugOf = (id: string) => id.replace(/\.md$/, "");
