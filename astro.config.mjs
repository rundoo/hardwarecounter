import { defineConfig } from "astro/config";
const domains = { hardwarecounter: "hardwarecounter.com", lumberretailer: "lumberretailer.com", gardenretailnews: "gardenretailnews.com" };
const site = process.env.SITE || "hardwarecounter";
export default defineConfig({ site: `https://${domains[site]}`, trailingSlash: "always", build: { format: "directory" } });
