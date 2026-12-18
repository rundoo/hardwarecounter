import { SITE } from "./sites";
export const SECTIONS = SITE.sections;
export const SEGMENTS: Record<string, string> = { all: "Across the trade", hardware: "Hardware", paint: "Paint", "farm-feed": "Farm & feed", lbm: "Lumber & building", garden: "Garden", flooring: "Flooring" };
export const fmt = (d: Date) => d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
export const short = (d: Date) => d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
export const slugOf = (id: string) => id.replace(/\.md$/, "");
export const href = (a: { id: string }) => `/articles/${slugOf(a.id)}/`;
export const sectionName = (t: string) => SECTIONS[t]?.name ?? t;
