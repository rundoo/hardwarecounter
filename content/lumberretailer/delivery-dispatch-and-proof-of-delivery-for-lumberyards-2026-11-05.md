---
title: "Delivery Dispatch and Proof of Delivery: Getting the Paper Off the Truck"
type: technology
date: 2026-11-05
summary: "For a yard the truck is part of the sale. What dispatch and proof of delivery should look like in yard software, with Rundoo's delivery tools as one example."
draft: false
sources:
  - title: "Scheduled deliveries (Rundocs)"
    url: "https://rundocs.com/help/pos/scheduled-deliveries/"
---

Rundoo makes the system used as the example below.

## Where deliveries go wrong

A yard sells material and then has to get it to a job site, on the right day, in the right order, with someone to sign for it. When that runs on a whiteboard and carbon tickets, the failures are familiar: a missed stop, a lost signature, a contractor calling to ask where the truck is.

## From sale to run

In Rundoo, a delivery starts on the cart. Staff click Schedule delivery, set the requested date and a time, confirm the job-site address and stage the sale for delivery. The time defaults to All day and can be narrowed to a window. Staged sales wait in a To schedule queue on the Deliveries calendar.

A delivery is a truck run for a departure date. It holds stops, one per address, and each stop carries the transactions going there. The dispatcher picks a driver, an optional carrier and notes. Rundoo's documentation says a transaction has to be staged for delivery to appear in the queue, so a sale marked pickup or carry-out will not show up.

## Stop order

With more than one stop, the run goes out in the order listed. A Route stops button puts the stops in a driving order, so the driver is not doubling back across town, and the dispatcher can accept that or drag stops into a different order. The driver sees the saved order on a phone.

## The driver's phone

According to Rundoo's documentation, the driver signs in to the Rundoo POS mobile app with a staff account, sees assigned deliveries and works the run without a paper sheet. The app lets the driver:

- navigate from one stop to the next
- capture proof of delivery at each stop, a photo and a signature
- record a failed attempt when nobody is there to receive the order

The run moves from Scheduled to In Progress to Completed, or to Cancelled. The store and the customer are notified when a delivery's status changes. Anyone who drives has to be added as staff first.

## Gaps to know about

Rundoo's own documentation is direct about limits. It does not ship a built-in "deliveries due today" alert, though a Dooey routine of type Report can text or email the dispatcher a daily rundown. And the calendar is scoped to one location at a time. A central dispatcher for several yards works from the List view with the location filter widened, because, in the documentation's words, "One shared calendar across all locations isn't available yet."

## What to ask

- Can a delivery be scheduled from the sale itself, with a date and a time window?
- Does the driver need paper, or only a phone?
- Is the proof of delivery a photo and a signature stored against the order?
- What happens when nobody is home?
- Who is notified when a run starts and finishes?
- Can one dispatcher see every yard's runs?

A yard with two trucks can live with a clumsy tool. With ten, routing and proof of delivery become the system's main job.
