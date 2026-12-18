---
title: "Quoting and Estimating Software for Lumberyards: What the Quote Should Do"
type: technology
date: 2026-11-17
summary: "A yard quote has to hold a price, carry attachments and turn into a sale without retyping. What to check in quoting software, with Rundoo as one example."
draft: false
sources:
  - title: "Drafts, quotes & will-calls (Rundocs)"
    url: "https://rundocs.com/help/pos/drafts-quotes-will-calls/"
  - title: "Custom prices (Rundocs)"
    url: "https://rundocs.com/help/pricing/custom-prices/"
---

A contractor takes a quote from your yard, shows it to the homeowner and comes back a week later to buy the lumber. He expects to see the same numbers he showed the homeowner.

We think that’s a good test of quoting and estimating software for an independent lumberyard. You’ve made a price commitment, so when your staff pulls up the quote a week later, the prices should still be there, the contractor should still be attached to it and you should be able to turn it into a sale without reentering a single line.

We’ll use Rundoo as an example and point out a few things we’d ask any software vendor to show us. Rundoo calls it a *quote*, though in Rundoo an *estimate* means the same thing.

## Which numbers can change in a week?

Rundoo freezes the price of each line when you save the quote. If your vendor raises your cost, you edit the MSRP or the promotion that gave the contractor a discount ends, the contractor still gets the price you quoted.

There are 2 numbers Rundoo’s documentation says can still change:

1. **Sales tax**. Rundoo recalculates sales tax at the current rates when you finalize the sale, so the total the contractor pays can change even if every price stayed the same.
2. **Cost**. Rundoo updates the cost to its current value when you complete the sale. So if your vendor raised your cost in the intervening week, you’ll see a lower margin on the sale than you saw on the quote.

But what if you *want* to update an old quote to today’s prices?

Rundoo doesn’t have a refresh-prices button. Its documentation gives admins a workaround: turn off the setting “When duplicating, preserve edited prices on sale” and duplicate the quote. Rundoo reprices every line on the duplicate.

We’d ask each vendor to show us how to do this in their software, particularly if you negotiated a price on a line you’d like to leave alone.

## Where does the contractor’s price come from?

Freezing the price does you very little good if you got it wrong to begin with. Say you’ve promised a contractor a specific price on a product for one job, and it’s different from what he’d ordinarily pay at your yard.

In Rundoo, **custom prices take precedence over pricing tiers**. If there’s an active custom price that matches the customer, product, location and date, Rundoo uses it. If there isn’t, Rundoo uses the customer’s pricing tier.

You can set a custom price as a discount off a reference tier, a target margin over cost or a fixed dollar price. For the contractor you promised a specific number, you’d use the fixed dollar price. You can also give it an end date.

If you’re looking for a place to give the contractor a discount as you’re saving the quote, you won’t find one in the quote panel. You apply the discount in the cart *before* you save the quote, either to an individual line or to the whole cart. A discount can also come from a promotion.

## What are you committing to the contractor?

There’s a pretty big difference between promising a contractor a price on the last piece of lumber you have in a particular length and promising him the piece of lumber itself.

Rundoo has 3 ways to hold a sale:

- **Draft**: You’re pausing a cart for your own purposes, with no customer attached.
- **Quote**: You’re offering a customer a price. You haven’t reserved any inventory.
- **Will-call**: You’ve committed the inventory to a known customer.

Rundoo’s documentation specifically warns that if you put the last one you have on will-call, nobody else can buy it until the customer picks it up or you void the will-call. If the contractor is still waiting to hear back from the homeowner, we’d save a quote.

You can take a deposit on a saved quote, a will-call or a special order.

## What goes on the quote?

Rundoo requires you to attach a customer. If you try to send a quote without one, you’ll see “A customer account is required to send a quote.”

The quote panel asks for an expiration date and gives you the options “Save”, “Save & Print” and “Save & Email”. Once you’ve saved the quote, you can use “Attach file” to keep a spec sheet, a reference photo or the customer’s plans with it.

## What we’d bring to a software demo

We’d bring a real quote you’ve already written, preferably one with several phases of a job, mixed lengths and a price you negotiated with the contractor. Have the vendor write it in their software so you can compare the prices line by line with what you actually quoted.

Then we’d come back a week later, open that same quote and see what changed. Have the vendor turn it into a sale while you watch. In Rundoo, the cart reloads at the quoted prices. We’d pay particular attention to the price you negotiated for that one job.
