// FRED series for the lumber market page. Fetched at build; falls back to the copy in data/fred/.
import { readFileSync, writeFileSync } from "node:fs";
export const SERIES = {
  WPU081: { name: "Lumber", unit: "PPI, 1982=100", url: "https://fred.stlouisfed.org/series/WPU081" },
  WPU0811: { name: "Softwood lumber", unit: "PPI, 1982=100", url: "https://fred.stlouisfed.org/series/WPU0811" },
  HOUST: { name: "Housing starts", unit: "thousands, SAAR", url: "https://fred.stlouisfed.org/series/HOUST" },
  PERMIT: { name: "Building permits", unit: "thousands, SAAR", url: "https://fred.stlouisfed.org/series/PERMIT" },
} as const;
export type Point = { d: string; v: number };
const cache = new Map<string, Point[]>();
export async function series(id: keyof typeof SERIES): Promise<Point[]> {
  if (cache.has(id)) return cache.get(id)!;
  const file = `data/fred/${id}.csv`;
  let csv = "";
  try {
    const r = await fetch(`https://fred.stlouisfed.org/graph/fredgraph.csv?id=${id}`, { signal: AbortSignal.timeout(15000) });
    if (r.ok) { csv = await r.text(); if (csv.split("\n").length > 10) writeFileSync(file, csv); else csv = ""; }
  } catch {}
  if (!csv) csv = readFileSync(file, "utf8");
  const pts = csv.trim().split("\n").slice(1).map((l) => l.split(",")).filter(([, v]) => v && v !== ".").map(([d, v]) => ({ d, v: +v }));
  cache.set(id, pts);
  return pts;
}
export const change = (p: Point[], back = 1) => {
  const a = p[p.length - 1], b = p[p.length - 1 - back];
  return { last: a, prev: b, pct: b ? ((a.v - b.v) / b.v) * 100 : 0 };
};
export const monthLabel = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
