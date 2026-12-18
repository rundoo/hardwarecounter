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

A contractor asks you to quote a lumber package, you put together the quote, and you still have three things to do: hold the material, schedule the truck and collect proof that the material made it to the job site.

A POS built for the front counter often stops at the receipt. When we evaluate software for a lumberyard or building supply store, we want to see how much of the work *after* the quote your staff can do in the same system.

Epicor BisTrack is built for this kind of work and is available in the cloud on Microsoft Azure or on-premises. As Rundoo puts it on its own comparison page, BisTrack “already does a lot for a lumber yard,” so we’d spend the demo walking through the practical steps below.

*Disclosure: Rundoo publishes Hardware Counter. We’re using Rundoo as an example here. According to its BisTrack comparison page, Rundoo is browser-based and handles sales, inventory, purchasing, charge accounts and deliveries across multiple locations.*

## 1) Hold the material

Say you have one unit left in the yard and a contractor asks for a price on it. Can you still sell it to somebody else?

In Rundoo, that depends on how your staff saved the sale. There are three ways to put a sale on hold, and only one of them holds the inventory:

- **Draft** is a cart your staff can set aside internally. You don’t even need a customer on it, and it doesn’t reserve inventory.
- A **quote** requires a customer and has an expiration date. You can print it, email it or save it, and the inventory is still available to other customers.
- **Will call** commits the inventory for pickup by a known customer.

Rundoo’s documentation warns that if you put that last unit on will call, nobody else can buy it until the customer picks it up or your staff voids the will call. So if the contractor hasn’t committed to buying the material, we’d use a quote.

If you’ve enabled deposits in Admin, you can take a deposit on either a saved quote or a will call. As the customer picks up part of the material, the deposit balance goes down.

## 2) Schedule the truck

In Rundoo, your staff can enter the requested delivery date, time window and job-site address right in the cart. The sale then shows up in **To schedule**.

There’s a distinction here we’d pay attention to in a demo. The contractor has told you when they’d like the material, but you haven’t yet decided when the truck will leave the yard or where else it’ll stop along the way.

A delivery run has a departure date, a carrier, a driver and one or more stops, each with its own address. Clicking **Route stops** puts the stops in driving order, and your staff can drag them around if they want to change the route.

### What if you’re out of stock at one yard but have plenty at another?

According to Rundoo’s BisTrack comparison page, the staff member writing the sale can see inventory by location and either fill the sale from the other yard or arrange a stock transfer. Staff at both yards can see the same deliveries.

## 3) Collect proof of delivery

According to Rundoo’s documentation, each driver needs their own staff account. From the Rundoo mobile staff app, the driver can navigate from stop to stop and collect a photo and a signature as proof of delivery. If nobody’s at the job site, the driver can record a failed attempt.

The run goes from **Scheduled** to **In Progress** to **Completed**, and both the store and the customer get notifications as the status changes.

## What we’d bring to the demo

We’d bring a real quote from your yard, preferably a lumber package with three phases and mixed lengths for a contractor who has four jobs going at once. Have the person giving the demo write up that quote and walk it all the way through delivery.

1. Can you see which of the contractor’s price tiers applies to each line?
2. Pick a product that’s out of stock at one yard and in stock at another. Can the staff member writing the sale see that and choose which yard fills it?
3. Deliver just the first phase. What shows up on the sale, and what shows up on the invoice?
4. When the truck leaves the yard, who gets notified?
5. Can the driver do the whole run from a phone, or does somebody at the yard still need to print paperwork?

If you send out two trucks a day, we think you can live with a pretty clumsy tool for scheduling deliveries. At ten trucks a day, we’d spend a good chunk of the demo routing those trucks and looking up proof of delivery for individual stops.
