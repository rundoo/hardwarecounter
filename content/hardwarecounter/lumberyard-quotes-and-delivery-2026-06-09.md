---
title: "Quotes, Will-Calls and Delivery Runs: How Lumberyard Software Handles the Truck"
type: technology
date: 2026-06-09
summary: "For a yard, a sale does not end at the counter. What to expect from quotes, will-calls and delivery routing in modern software, with Rundoo and Epicor BisTrack as examples."
sources:
  - title: "Scheduled deliveries (Rundocs)"
    url: "https://rundocs.com/help/pos/scheduled-deliveries/"
  - title: "Drafts, quotes and will-calls (Rundocs)"
    url: "https://rundocs.com/help/pos/drafts-quotes-will-calls/"
  - title: "Switch from Epicor BisTrack to Rundoo (Rundoo comparison page)"
    url: "https://rundoo.ai/switch/bistrack/"
---

Hardware Counter is published by Rundoo. Rundoo is one example below, next to other systems.

## The sale is only half the job

A lumberyard or building supply store quotes a package, holds material, schedules a truck and collects proof the order arrived. A POS built for the front counter often stops at the receipt. The software that fits a yard handles the three steps after the quote.

Epicor BisTrack is one system built for this work. Rundoo's own comparison page says BisTrack "already does a lot for a lumber yard," and lists it as available in the cloud on Microsoft Azure or on-premises. Rundoo is a browser-based system that handles sales, inventory, purchasing, charge accounts and deliveries across locations, according to the same page, so the useful question is what each step looks like in practice.

## Quote, draft or will-call

Rundoo separates three held states. A draft is an internal paused cart with no customer and no reserved stock. A quote needs a customer, reserves nothing, has an expiration date, and can be printed, emailed or saved. A will-call commits inventory for a known customer to pick up. Rundoo's documentation warns that a will-call on the last of an item blocks other buyers until it is picked up or voided, so use a quote when a customer has not committed.

Once a store turns on deposits in Admin, a saved quote or will-call can take a deposit, and each partial pickup draws down the balance.

## Delivery

In Rundoo a sale is staged for delivery from the cart with a requested date, a time window and the job-site address. Staged sales wait in a To schedule queue. A delivery run is a departure date with one or more stops, each stop an address, plus a carrier and a driver. The Route stops button puts stops in a driving order, and staff can drag them to change it.

The driver works from the Rundoo mobile staff app. According to the documentation, they can navigate stop to stop, capture a photo and a signature as proof of delivery, and record a failed attempt if nobody is there. The run moves from Scheduled to In Progress to Completed, and the store and customer are notified when the status changes. Drivers need their own staff account.

Rundoo's BisTrack comparison adds that staff can see stock at each location while writing a sale, so a yard can fulfill from another location or transfer the stock, and both yards see the same deliveries.

## How to test a vendor

- Bring a real quote: three phases, mixed lengths, a contractor with four jobs.
- Ask how a partial delivery shows on the order and on the invoice.
- See whether the driver needs paper or just a phone.
- Check who is notified when a truck leaves.
- Ask what happens when one yard is out of stock and another has it.
- Ask how contractor price tiers apply to each line.

A yard that sends two trucks a day can live with a clumsy tool. At ten, the routing and proof of delivery become the system's main job.
