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

Rundoo’s AI assistant, Dooey, can answer questions about your yard using live store data, create records and draft a purchase order for your buyer to review. According to Rundoo’s documentation, even if you schedule Dooey to put together a purchase order every week, it won’t place it. Your buyer reviews the draft, makes adjustments and submits the PO.

We think the place to start in an independent yard office is with the questions you find yourself asking every week. You already know what you want to ask, you just may not know which report will give you the answer.

## Which report do I need?

Who owes me the most money? What haven’t I sold in 60 days? What do I need to reorder this week? Which customers quit buying from me?

Typically, to answer each of these you’d pick a report, set up the filters and export the results. An AI assistant with access to your live store data gives you a shortcut.

Dooey, for example, draws on your sales, inventory, customer and receivables data. Here are a few examples of questions you can ask it, straight from Rundoo’s documentation:

- "which customers have the highest outstanding balances"
- "which SKUs haven't sold in 60 days"
- "what should I reorder this week"

We like these as a starting point because if you ask a question you’re used to answering every week, it’s pretty easy to spot a wrong answer. And even if the answer is way off, nothing in your system has changed.

## Who can change a price?

Dooey can create quite a few things in your system, including a vendor, customer, product, tag, unit of measure and custom price rule. It uses the login of the person asking, so if a staff member doesn’t have permission to change prices, asking Dooey to change them won’t get around that.

For certain actions, Dooey shows you what it plans to do first and waits for your go-ahead:

- Changing prices
- Deleting records
- Making changes to more than roughly 10 records

*Note: Dooey can only deactivate customers, products and vendors. It can’t permanently delete them.*

One caveat in Rundoo’s documentation we’d pay particular attention to: Dooey doesn’t second-guess what you ask it to do. If you ask it to create the wrong vendor, it’ll create the wrong vendor.

## What we’d put on a schedule

Rundoo calls a scheduled Dooey run a *routine*. There are three types, and we see a use for each in a yard office:

1. **Daily Summary**: Dooey looks at yesterday’s activity and texts you what stood out. We’d put this on the owner’s phone for a morning read.
2. **Order**: We’d have Dooey draft a weekly purchase order for the buyer. Lumber prices and lead times change, so we’d leave it to the buyer to adjust the list before submitting the PO.
3. **Report**: We’d set up a standing report on overdue contractor accounts.

Routine results go by text or email only to the staff you assign to the routine. One detail that’s easy to miss: if you get a report you like in a chat and type "email me this every day", you haven’t actually scheduled anything. You have to set up a routine.

## What to ask your software vendor

If you’re evaluating an AI assistant for your yard, we’d ask the vendor to walk you through a few things:

- Is the assistant part of the system where you keep your store records, or does it read an export?
- Whose permissions does it use? Which changes require a person’s go-ahead?
- If I ask it to reorder lumber, will it place a purchase order or just draft one?
- Where does my store data go, and does anyone use it to train AI models? Rundoo, for example, says in its documentation that it doesn’t sell store data or use it to train AI models.
- Which of the things you just showed me can I put on a schedule, and who gets the results?

We’d spend the first month asking read-only questions and checking the answers against the reports you’d ordinarily use. After that, we’d start letting the assistant make changes to your records, but only the ones you trust it to make.
