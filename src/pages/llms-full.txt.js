import { llmsFull } from "../llms";
export const GET = async ({ site }) => new Response(await llmsFull(site), { headers: { "content-type": "text/plain; charset=utf-8" } });
