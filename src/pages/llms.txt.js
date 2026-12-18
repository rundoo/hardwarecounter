import { llmsIndex } from "../llms";
export const GET = async ({ site }) => new Response(await llmsIndex(site), { headers: { "content-type": "text/plain; charset=utf-8" } });
