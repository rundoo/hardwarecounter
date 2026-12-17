---
title: "Card Surcharges at the Counter: Settings, Signs and the State Map to Check First"
type: technology
date: 2026-04-14
summary: "A surcharge can offset card fees, but networks and states set rules. What your POS has to support, what Visa requires, and how Rundoo handles the rate and the receipt line."
sources:
  - title: "Visa: Regulations and fees for business"
    url: "https://www.visa.com/en-us/support/business/regulation-fees"
  - title: "Card surcharges (Rundocs)"
    url: "https://rundocs.com/help/admin-settings/card-surcharges/"
---

Hardware Counter is published by Rundoo. Rundoo is one example below, next to other systems.

## The rules come from three places

Card fees are a real line on a supply store's income statement, especially for contractors who put a four-figure order on a card. A surcharge is one way to recover part of that. Whether you can use it depends on the card network, the state and your processor.

Visa's business page says merchants must notify their acquirer 30 days before they begin surcharging, and it links to sample signs for telling customers about the fee. The page does not give a rate cap in the text we could read, so get the current number from your processor. States differ more. Rundoo's documentation says a handful of states, Connecticut and Massachusetts at last check, prohibit surcharges, while others require signage or cap the percentage. Canada limits card surcharges to 2.4%, according to the same documentation.

The practical result is that the software has to let you set the rate yourself and show the fee clearly on the receipt.

## What a surcharge setting should do

A good implementation has a few traits. The rate is a single number you can lower when a rule changes. The fee prints as its own line, so the customer sees what they paid and why. Cash, checks and charge accounts never see it. Staff can waive it on one sale, and you can exempt a customer who should never pay it.

## How Rundoo does it

In Rundoo the setting sits in Admin, under Communications. It is off until you enter a rate. The input accepts 0% to 4% with decimals, so a store under a 2.4% cap enters 2.4. The fee shows as a separate "Card fee (N%)" line between sales tax and the sale total and prints on the receipt, which Rundoo's documentation calls the disclosure most state laws require.

Other details from Rundoo's documentation:

- The rate is company-wide, not per location or per sale.
- It applies only to the Card tender, not gift cards or ACH.
- A checkbox on the cart waives the fee for one sale, and a per-customer toggle exempts an account permanently.
- A separate toggle decides whether the fee itself is taxed. Rundoo leaves it off by default and does not turn it on automatically, because the right answer depends on your jurisdiction.

Rundoo's documentation also says the store, not Rundoo, is responsible for compliance.

## Before you switch it on

- Read your processor agreement and Visa's notification rule, then give the required notice.
- Look up your state. If surcharges are prohibited, the documentation's advice is to leave the rate at 0% and absorb the fee.
- Post a sign at the door and the counter.
- Test one sale and read the receipt.
- Check how the fee appears on contractor invoices and refunds.
- Ask your accountant how the fee should be taxed.

A surcharge is a pricing decision, not just a setting. Tell your regular customers before the first receipt shows it.
