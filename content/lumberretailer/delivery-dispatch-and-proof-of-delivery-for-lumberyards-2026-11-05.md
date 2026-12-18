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

## Where deliveries go wrong

The contractor calls wondering where the truck is and, looking at the whiteboard, you realize the driver missed a stop. Or the driver got the material to the job site on the day the contractor requested, got someone to sign for it and now nobody can find the carbon copy with the signature.

We’ll use Rundoo as an example of how you can dispatch a truck and get proof of delivery without sending paperwork along with the driver.

## From sale to run

In Rundoo, your staff click *Schedule delivery* in the cart, enter the date the customer wants the material, verify the job site address and stage the sale for delivery. You can leave the time at *All day* or specify a delivery window.

Staging puts the sale in the *To schedule* queue on the Deliveries calendar. If you’re looking for a sale in that queue and can’t find it, check whether your staff selected pickup or carry-out. According to Rundoo’s documentation, neither gets the sale into the queue.

What Rundoo calls a *delivery* is a truck run with a departure date. You have a stop for each address on the run, so if you have several sales going to the same job site, they all go on the same stop. The dispatcher assigns a driver and can add a carrier and notes.

## Stop order

The sequence you save is the sequence the driver sees on the phone. For a run with multiple stops, the dispatcher can click *Route stops* to get a suggested driving route that avoids backtracking across town, then drag any stops that need to come earlier or later than Rundoo suggests.

## The driver’s phone

According to Rundoo’s documentation, you’ll need to add everyone who drives for you as staff. Drivers use their staff accounts to sign in to the Rundoo POS mobile app, where they can see their assigned runs and:

- Get directions to the next stop
- Take a photo and collect a signature at each stop as proof of delivery
- Log a failed delivery attempt if nobody’s at the job site to take the material

Both you and your customer get notified as the run goes from *Scheduled* to *In Progress* to *Completed*, or if its status changes to *Cancelled*.

## Gaps to know about

If you dispatch trucks for several yards, you can see all their runs in *List* view by expanding the location filter. The calendar only shows one yard at a time. From Rundoo’s documentation: "One shared calendar across all locations isn't available yet."

There’s also no built-in "deliveries due today" alert. You can set up a Dooey routine of type *Report* to send your dispatcher the day’s deliveries by text or email.

## What to ask

With two trucks you can put up with a fair amount of clumsiness in your software. With ten, we’d put routing and proof of delivery at the top of the list when evaluating a system:

- Can staff pick a delivery date and time window right in the sale?
- What paperwork, if any, does the driver need in addition to a phone?
- Can we pull up the sale and see both the photo and the signature?
- How does the driver record an attempt if nobody’s there to sign?
- Who gets word when the truck heads out and when the driver finishes the run?
- Can our dispatcher see runs for all our yards at once?
