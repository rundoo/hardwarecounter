---
title: "AI in the Yard Office: Where It Helps and Where a Person Still Decides"
type: technology
date: 2026-11-19
summary: "Yard office AI is useful for lookups, reports and drafts, and risky for anything that changes prices or records. What to ask any vendor, with Rundoo's Dooey as one example."
draft: false
sources:
  - title: "Dooey (Rundocs)"
    url: "https://rundocs.com/help/rundoo-ai/rundoo-ai/"
  - title: "Routines (Rundocs)"
    url: "https://rundocs.com/help/rundoo-ai/ai-agents/"
---

Rundoo’s AI assistant, Dooey, can tell you what it thinks you should reorder this week and even draft the purchase order for you. You still decide what to buy and send the PO to your vendor.

We’ll use Dooey as an example of where that decision sits for a few of the things you do in the yard office.

## Start with the questions you already ask

Who owes you money? What’s been sitting in the yard for 60 days? Which contractors have stopped buying from you?

You probably know which report to pull for some of these, and even then you have to go find it, set the filters and export it. An AI assistant with access to your live store data can do that work for you.

We think this is a good place to try AI because you can pretty easily tell if it got the answer wrong and, even if it did, nothing in your system has changed.

## What Dooey can answer

Per Rundoo’s documentation, Dooey uses your sales, inventory, customer and receivables data to answer questions like:

- "which customers have the highest outstanding balances"
- "which SKUs haven't sold in 60 days"
- "what should I reorder this week"

It’s particularly handy when you know exactly what you want to know and have no idea which report would tell you.

## What Dooey can change

You can ask Dooey to add a vendor, customer or product, or even set up a tag, unit of measure or custom pricing rule.

If you’re comparing AI assistants, we’d spend some time on the limits here:

- **Your permissions apply.** Dooey uses your login, so a staff member who can’t change a price can’t get Dooey to change it either.
- Dooey tells you what it plans to do and asks for your OK before deleting a record, changing a price or making changes to more than about 10 records at a time.
- For customers, products and vendors, the most it can do is deactivate the record. It can’t delete it permanently.

One caveat from Rundoo’s documentation: Dooey takes you at your word. If you give it the wrong vendor to set up, that’s the vendor it’ll set up.

## Putting Dooey on a schedule

Rundoo calls a scheduled task a *routine*. There are three kinds: Daily Summary, Order and Report.

We think there’s a pretty good use for each in a lumber yard:

1. **Daily Summary**: Each morning the owner gets a text with highlights from the day before.
2. **Order**: Each week Dooey drafts a PO for your buyer. With both lumber prices and lead times changing, we’d want the buyer to review and edit that PO. Per Rundoo’s documentation, the buyer also has to submit it.
3. Report: Keep tabs on contractors whose charge accounts are past due.

Only staff you assign to the routine get the results, by text or email. And typing "email me this every day" in Chat won’t do it! You have to set up a routine.

## What we’d ask any vendor

- Does the assistant work directly in the system where I keep my records or off an export?
- Whose permissions apply when it makes a change?
- What does it need my OK to do?
- Can it submit a PO or just draft it?
- Where do you send my data? Do you train AI models on it? (Rundoo says in its documentation that it neither sells store data nor trains AI models on it.)
- What can I put on a schedule and who gets the results?

We’d spend a month asking questions and checking the answers before letting the assistant make any changes, and then give it only the work you trust it to do.
