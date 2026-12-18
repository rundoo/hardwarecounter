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

Rundoo has put delivery scheduling in the cart and proof of delivery on the driver’s phone. Staff at the yard can set a delivery date and time when they make the sale, the dispatcher can group sales into truck runs and put the stops in driving order, and the driver can collect a photo and a signature at each job site.

For an independent lumber yard, we think the interesting part is what happens between the sale and the signature. You need to get the material to the job site on the right day, in the right sequence and when someone’s there to sign for it. With a whiteboard and carbon tickets, it’s easy to miss a stop or lose the copy with the signature. And somewhere in there you get a call from a contractor who wants to know where the truck is.

We took a look at Rundoo’s documentation to see how much of that work you can do without putting a sheet of paper on the truck.

## Getting a sale onto the dispatch calendar

From the cart, a staff member selects **Schedule delivery**, sets the requested date and time and confirms the job-site address. The time defaults to **All day**, which staff can narrow to a delivery window.

That stages the sale for delivery and puts it in the **To schedule** queue on the Deliveries calendar.

There’s a distinction here that’s easy to miss. Even though staff at the counter selected *Schedule delivery* and put a date on the sale, the dispatcher still has to put it on a truck run. And according to Rundoo’s documentation, a sale has to be staged for delivery to show up in the queue at all. If the dispatcher can’t find a sale, we’d first check whether staff marked it for pickup or carry-out.

## What constitutes a delivery?

In Rundoo, a *delivery* is a truck run. It has a departure date and a list of stops, one stop per address. If you have multiple sales going to the same job site, the dispatcher attaches them all to that stop.

The dispatcher selects a driver and can add a carrier and notes. With more than one stop on the run, the order the dispatcher lists them in is the order the driver sees on the phone.

The **Route stops** button sorts the stops into a suggested driving order to cut down on backtracking across town. The dispatcher can accept that sequence or drag the stops into a different order before saving. We like that last bit of flexibility. The shortest drive across town won’t do you much good if you get to a job site before the contractor’s there to sign.

## What goes on the truck

According to Rundoo’s documentation, you first have to add the driver as a staff member. The driver then signs into the Rundoo POS mobile app with that staff account and sees the deliveries assigned to them. No paper run sheet needed.

From the phone, the driver can navigate from stop to stop and capture proof of delivery at each job site with a photo and a signature. If nobody’s there to receive the material, the driver can record a failed attempt.

A run goes from **Scheduled** to **In Progress** to **Completed**, or it can be **Cancelled**. Both the yard and the customer get a notification when the delivery status changes.

As for that contractor calling to ask where the truck is, there’s a limit to what we’d infer from those notifications. Knowing the run is in progress tells you the truck has started its run. It doesn’t tell you where the truck is right now.

## Two limits for the dispatcher

1. **There’s no built-in “deliveries due today” alert.** The workaround in Rundoo’s documentation is to set up a Dooey routine of type **Report** to send the dispatcher a daily rundown by text or email.
2. **The calendar shows one location at a time.** If you have one dispatcher running trucks out of several yards, the dispatcher needs to switch to List view and widen the location filter. Per Rundoo’s documentation, “One shared calendar across all locations isn't available yet.”

## What we’d ask to see in a demo

With two trucks, you can put up with a somewhat clumsy dispatch tool. At ten trucks, we think routing and proof of delivery are as much a part of the job of your core system as making the sale.

If you’re evaluating software for your yard, we’d ask whoever’s giving the demo to walk a sale from the counter to the job site and then pull it back up at the counter.

- Can staff schedule delivery right from the sale? Where do they pick the date and narrow the time window?
- Can the driver do the whole run from a phone or does the dispatcher still need to print something?
- When we pull up the sale back at the yard, where do we find the photo and the signature from that stop?
- What does the driver record if nobody’s there to receive the material, and what will the dispatcher see?
- Who gets notified when the run starts and when it finishes?
- If one dispatcher handles all our yards, can you show us all the truck runs for today across all those yards in one view?
