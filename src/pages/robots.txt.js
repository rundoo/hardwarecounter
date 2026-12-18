// Search engines and AI crawlers are all welcome; named so no crawler has to guess.
const AI = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Googlebot", "Bingbot", "Applebot", "Applebot-Extended", "CCBot", "Amazonbot", "meta-externalagent", "DuckAssistBot", "MistralAI-User"];
export const GET = ({ site }) => new Response(
  [...AI.map((b) => `User-agent: ${b}\nAllow: /\n`), "User-agent: *\nAllow: /\n", `Sitemap: ${new URL("/sitemap.xml", site)}`,
   `# LLM-readable index: ${new URL("/llms.txt", site)}`, `# Full text: ${new URL("/llms-full.txt", site)}`, ""].join("\n"),
  { headers: { "content-type": "text/plain; charset=utf-8" } });
