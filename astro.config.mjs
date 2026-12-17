import { defineConfig } from "astro/config";
export default defineConfig({ site: "https://hardwarecounter.com", trailingSlash: "always", build: { format: "directory" } });
