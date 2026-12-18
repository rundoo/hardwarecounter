---
title: "Board Feet, Linear Feet and Pieces: Units of Measure in Yard Software"
type: technology
date: 2026-12-15
summary: "A yard buys in one unit, stocks in another and sells in a third. What to check in yard software for units of measure, with Rundoo as one example."
draft: false
sources:
  - title: "Units of measure (Rundocs)"
    url: "https://rundocs.com/help/admin-settings/units-of-measure/"
  - title: "Switch from Epicor BisTrack to Rundoo (Rundoo comparison page)"
    url: "https://rundoo.ai/switch/bistrack/"
  - title: "Switch from ECI Spruce to Rundoo (Rundoo comparison page)"
    url: "https://rundoo.ai/switch/spruce/"
---

You buy a bunk or bundle from the mill, count the pieces on the rack and quote a contractor by the linear foot or the board foot. If your yard software gives you one unit of measure per product, you’re doing the conversions in your head and both your count and your margin can drift.

When you compare systems, we’d ask each software vendor to show you **one product you buy in one unit, stock in another and sell in yet another**. We looked at how Rundoo handles this and found a few things we’d want to check in any system, including Rundoo.

## What you set up once vs. once per product

In Rundoo you define a unit of measure once for the whole company. You give it a name, a short abbreviation and, if you’d like, some notes. Rundoo’s documentation gives EA, BOX, GAL and Board Foot as examples, and its lumber comparison pages list BF and MBF.

The *conversion* goes on the product’s Settings tab. You tell Rundoo how much of the stocking unit you get in each alternate unit, and that conversion applies to that product only.

Rundoo’s documentation uses wire on a roll as an example. You buy it by the roll, stock it by the foot and sell it by the foot. On that product you set **1 ROLL = 500 FT**. When you receive a roll, Rundoo adds 500 feet to your on-hand count and at checkout your staff enters the exact footage cut. You haven’t told Rundoo that every roll of anything you buy has 500 feet on it.

Each product has 5 default units, one each for stocking, pricing, sales, purchase orders and transfers. All 5 start out as the product’s base unit and you can change each independently.

The wire example fits other products that arrive in one unit and leave in another. We’d have the vendor walk through the math with your own pieces and lengths.

## What your staff can enter at the counter

Say you cut 2.25 feet for a customer. In Rundoo, to sell the 2.25 feet you need to turn on **Allow decimal quantities** on the product’s *Inventory* tab (not the Settings tab where you put the conversion).

If you want your staff to be able to choose a pricing unit different from the sale unit as they enter a line, turn on **Allow separate pricing unit selection in sales cart**. It’s off by default.

Rundoo also documents a setup it calls *tally products* for products that are “cut to size, piece by piece, and priced by the foot or the square foot,” and Rundoo does the math while keeping the detail for each piece on the ticket.

## Which units come over when you switch?

Units of measure are often the hardest part of switching yard software, and even if you’ve picked the system you’re switching *to*, the answer depends on which system you’re switching *from*.

Rundoo’s Spruce page lists units of measure among the data it can import, specifically base, sell, price and receive. On its BisTrack page, Rundoo says contractor price tiers, units of measure and jobs “are set up with your implementation manager rather than imported.”

Here’s what we’d ask any vendor, Rundoo included:

1. Can you show us how to buy, stock, price and sell the same product in different units?
2. If we change the conversion on that product, does it change anywhere else?
3. Can our staff enter 2.25 feet at checkout for a piece we cut to length?
4. On a single line, can we price by a different unit than we sell by?
5. Which units will you import from our current system and which will we have to set up again by hand?
