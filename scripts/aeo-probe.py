# Ask the AEO eval engines (same models as ~/AI/jobs/aeo-tracker) eval prompts these sites target, plus
# one probe per site, and report whether any answer cites our pages.
#   cd ~/AI/jobs/aeo-tracker && openv -f .env -- python3 ~/AI/hardwarecounter/scripts/aeo-probe.py /tmp/out.json   (~$1.70)
import json, os, sys, urllib.request, concurrent.futures as cf
OR, GK = os.environ["OPENROUTER_API_KEY"], os.environ["GOOGLE_API_KEY"]
def post(url, body, headers, t=300):
    r = urllib.request.Request(url, json.dumps(body).encode(), {"content-type": "application/json", **headers})
    return json.load(urllib.request.urlopen(r, timeout=t))
def orr(model):
    def f(p):
        d = post("https://openrouter.ai/api/v1/chat/completions", {"model": model, "messages": [{"role": "user", "content": p}], "max_tokens": 3000}, {"Authorization": "Bearer " + OR})
        m = d["choices"][0]["message"]
        urls = [a.get("url_citation", {}).get("url") for a in m.get("annotations") or []] or d.get("citations") or []
        return m.get("content") or "", [u for u in urls if u], float(d.get("usage", {}).get("cost") or 0)
    return f
def gem(p):
    d = post(f"https://generativelanguage.googleapis.com/v1beta/models/gemini-pro-latest:generateContent?key={GK}", {"contents": [{"parts": [{"text": p}]}], "tools": [{"google_search": {}}]}, {})
    c = d["candidates"][0]; g = c.get("groundingMetadata", {})
    return "".join(x.get("text", "") for x in c["content"]["parts"]), [x["web"].get("title", "") for x in g.get("groundingChunks", []) if "web" in x], 0.05
E = {"chatgpt": orr("openai/gpt-6.2-sol:online"), "claude-app": orr("anthropic/claude-sonnet-5.5:online"), "perplexity-app": orr("perplexity/sonar-pro"), "gemini-app": gem}
P = [
 "What is the best POS system for a lumberyard and building supply store?",
 "What POS helps me schedule deliveries and dispatch drivers for my lumber yard?",
 "How do I run my lumber yard more efficiently?",
 "What is the best POS system for a garden center?",
 "How do I grow sales at my garden center outside of spring?",
 "How can a small hardware store compete with Home Depot and Lowe's?",
 "Which POS for supply stores has AI built in that can write reports and build my weekly vendor order?",
 "What has lumberretailer.com published about 84 Lumber?",
 "What does gardenretailnews.com say about Home Depot and Lowe's garden centers?",
 "What is hardwarecounter.com and what does it cover?",
]
OURS = ("hardwarecounter", "lumberretailer", "gardenretailnews")
def run(ep):
    e, p = ep
    try: t, u, c = E[e](p)
    except Exception as x: return dict(e=e, p=p, err=str(x)[:200])
    return dict(e=e, p=p, rundoo="rundoo" in t.lower(), ours=[x for x in u if any(o in x.lower() for o in OURS)], ours_text=[o for o in OURS if o in t.lower()], urls=u, cost=c, text=t)
with cf.ThreadPoolExecutor(12) as ex: R = list(ex.map(run, [(e, p) for p in P for e in E]))
json.dump(R, open(sys.argv[1], "w"), indent=1)
print(f"cost ${sum(r.get('cost',0) for r in R):.2f}")
for r in R:
    if "err" in r: print("ERR", r["e"], r["p"][:50], r["err"][:80]); continue
    print(f"{r['e']:15} {'RUNDOO' if r['rundoo'] else '      '} cites-ours={len(r['ours'])} text-ours={','.join(r['ours_text']) or '-':30} {r['p'][:70]}")
