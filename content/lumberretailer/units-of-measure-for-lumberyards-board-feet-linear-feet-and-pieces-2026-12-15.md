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

Rundoo is one example below, next to other systems.

## The same stick, three units

A yard buys a bunk or a bundle from the mill, counts pieces on the rack and quotes a contractor by the linear foot or the board foot. If software forces one unit everywhere, someone does the conversion in their head, and that is where counts and margins drift. The test for any system is whether one product can be bought in one unit, stocked in another and sold in a third.

## How Rundoo sets it up

In Rundoo, units of measure are defined once for the company. Each has a name, a short abbreviation and optional notes. The documentation's examples include EA, BOX, GAL and Board Foot, and its comparison pages for lumber list BF and MBF.

The conversions are set per product, on the product's Settings tab. A conversion says how an alternate unit relates to the stocking unit, and defining one on a product does not create the rule anywhere else. Each product also gets defaults for five flows: stocking, pricing, sale, order and transfer. Each default starts at the product's base unit and can be changed per flow.

The documentation's cut-to-length example uses wire on a roll. The product is ordered by the roll, set to 1 ROLL = 500 FT, and stocked and sold by the foot. Receiving one roll adds 500 feet to on-hand, and the cashier types the exact footage cut. The same setup fits other products that arrive in one unit and leave in another. Check it on your own pieces and lengths.

## Fractions and the cart

Two details are easy to miss. Selling a fraction, such as 2.25 feet, needs Allow decimal quantities, and that switch is on the product's Inventory tab, not the Settings tab. And a toggle called Allow separate pricing unit selection in sales cart lets a cashier choose which unit the price refers to when the line is rung up. It is off by default.

Rundoo also has tally products, described in its documentation as the setup for things "cut to size, piece by piece, and priced by the foot or the square foot," where Rundoo does the math and keeps each piece on the ticket.

## Units when you switch systems

Units are often the hardest part of a migration. Rundoo's Spruce page lists units of measure, base, sell, price and receive, among the data it can bring over. Its BisTrack page says something different: contractor price tiers, units of measure and jobs "are set up with your implementation manager rather than imported." Ask any vendor, including this one, which of your units will come across and which you will rebuild.

## What to ask

- Can one product be ordered, stocked, priced and sold in different units?
- Is the conversion per product or global?
- Can a cashier sell a cut length by typing a decimal?
- Can the price unit differ from the sale unit on one line?
- Do the units on your old system import, or are they rebuilt by hand?
