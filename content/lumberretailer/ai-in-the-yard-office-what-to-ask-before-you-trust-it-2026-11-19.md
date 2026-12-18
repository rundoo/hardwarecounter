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

Rundoo makes Dooey, which is the example used below.

## Start with the questions you already ask

The yard office asks the same questions all week. Who owes us money, what has not moved in 60 days, what should we reorder, who stopped buying. Each one usually means finding the right report, setting its filters and exporting it. Assistants that answer from live store data go after that work first, and it is a fair place to start because a wrong answer is easy to spot and nothing in the system changes.

## What Dooey answers

Rundoo's documentation says Dooey is grounded in the store's own sales, inventory, customers and receivables data. Its examples include "which customers have the highest outstanding balances," "which SKUs haven't sold in 60 days" and "what should I reorder this week." The documentation describes it as a shortcut when you know the question but not which report to open.

## What Dooey does

Dooey can also create records, such as a vendor, a customer, a product, a tag, a unit of measure or a custom price rule. The limits are the part to compare across vendors:

- Dooey acts under the asker's own login, so it is bound by that person's permissions. If a staffer cannot change prices, asking Dooey does not get around it.
- For deleting records, changing prices or touching more than roughly 10 records at once, Dooey shows the plan and waits for a go-ahead.
- Customers, products and vendors cannot be permanently deleted, only deactivated.
- Rundoo's documentation says Dooey does not second-guess a prompt. Ask it for the wrong vendor and it creates the wrong vendor.

## Routines: the scheduled version

A routine is Dooey set up to run on a schedule. Rundoo offers three types: Daily Summary, Order and Report. A Daily Summary reviews yesterday and texts what is worth noticing. An Order routine drafts a purchase order, and the documentation says it does not place the order. It drafts the list for a person to review, adjust and submit. The documentation also says a routine delivers only to assigned staff by text or email, and that asking in Chat to "email me this every day" will not schedule anything. That takes a routine.

## What this means for a yard

Three jobs fit well. A morning summary for the owner. A weekly reorder draft that a buyer edits, which matters when lead times and lumber prices both move. And a standing report on overdue contractor accounts.

## Questions for any vendor

- Is the assistant part of the system of record, or does it read an export?
- Whose permissions does it use?
- Which actions need a human go-ahead?
- Can it place an order, or only draft one?
- Where does my data go, and is it used to train models? Rundoo's documentation says it does not sell store data or use it to train AI models.
- Can it be scheduled, and who receives the result?

Start with read-only questions, watch the answers for a month, then add the write actions you trust.
