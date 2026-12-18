---
title: "Flats, Packs and Cells: Setting Up Units of Measure So One Plant Is One Product"
type: technology
date: 2026-01-28
summary: "Garden centers sell the same plant as a cell, a 6-pack, a half flat and a full flat. Here is how units of measure work and what to ask your POS."
draft: false
sources:
  - title: "Rapid Garden POS advertorial (Garden Center, March 22, 2018)"
    url: "https://www.gardencentermag.com/article/rapid-garden-pos-march-2018"
  - title: "Units of measure (Rundoo Rundocs)"
    url: "https://rundocs.com/help/admin-settings/units-of-measure/"
  - title: "Product prices (Rundoo Rundocs)"
    url: "https://rundocs.com/help/pricing/product-prices/"
---

Your grower ships you petunias by the flat, you sell them by the single pack, the 6-pack or the whole flat, and a customer buying the whole flat expects to pay a little less per plant.

If you set up each of those options as a separate product in your POS, you now have 3 inventory counts for 1 plant. Those counts can get out of sync, and at checkout your staff has to figure out which barcode to scan.

We’d spend a January afternoon before you place your spring purchase order setting up **units of measure** for your biggest sellers. The goal is to have 1 product with 1 stock number, regardless of how many ways you sell it.

## Buying by the flat, counting by the pack

You can buy a product in one unit, count it in another and sell it in several others. We’d pick the unit you use to count what’s on the bench as your stocking unit, then tell your POS how many of those units are in each of the other pack sizes.

Garden Center ran an advertorial for Rapid Garden POS back in 2018 that described “using variable units of measure (for example, 6-pack, half flat, or full flat) without having to create separate items for each unit.”

That’s marketing copy from a POS vendor, so here’s what we’d ask the vendor to show us: **Start with a full flat in stock, sell half a flat and show us how many packs are left in inventory.**

## What to ask your POS vendor

- Can you set how many packs go in a flat separately for each product, or does that conversion apply to the whole store?
- Can you buy by the flat if you stock by the pack? Can you also sell by the flat if you stock by the pack?
- If you give customers a price break for buying a whole flat, can you set the price per plant to drop when they buy that quantity?
- Can your staff enter half a flat at checkout without a workaround?

The hardest one is **mix and match**. If you let customers fill a flat with multiple varieties, ask the vendor to check out a customer buying a flat that way, then show you the inventory count for each variety. We wouldn’t settle for a verbal yes on this one.

## How it works in Rundoo

As an example, Rundoo’s documentation (Rundocs) describes a base unit of measure for every product. You define the units once for your store, but you set the conversions from alternate units to the base unit separately for each product. So if you tell Rundoo how many packs are in a flat of petunias, that rule won’t carry over to anything else.

For each product you can set a default unit for stocking, pricing, sales, purchase orders and transfers.

The break-pack example in Rundocs is a product you buy by the box, stock by the sleeve and sell by the sleeve. When you receive 1 box, the number of sleeves you have on hand goes up by however many sleeves are in the box. No second SKU needed.

Buying by the flat and selling by the cell or pack follows the same pattern, but the example in Rundocs is boxes and sleeves. You’ll need to set up and test your own conversions for the plants you sell.

A few settings to look for:

- **Quantity breaks** are under alternate pricing on the product.
- To allow decimal quantities (eg, half a flat), look for the switch on the product’s Inventory tab.
- There’s a separate toggle to let staff choose the pricing unit in the cart.

For mix-and-match flats, we’d ask Rundoo for the same demonstration we’d ask of any other POS vendor.

## What we’d do that January afternoon

1. Make a list of the units you use in your store, eg, cell, 4-inch, quart, 6-pack, flat, yard and bag.
2. Pick the stocking unit for each product based on how you count it on the bench.
3. Set up the conversions for your 10 biggest sellers and check out a test sale for each.
4. Receive a flat and check that the count went up by the right number of cells or packs.
5. If you discount whole flats, set the quantity price break and check what the customer pays per plant.

Give those 10 products a week of real selling, then go out to the benches and count them. If the counts match what’s in your POS, follow the same steps for the rest of your catalog.
