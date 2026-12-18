---
title: "The Penny Is Gone: Setting Up Cash Rounding Without Breaking Your Sales Tax"
type: technology
date: 2026-09-30
summary: "Congress has sent the Common Cents Act to the President as pennies leave circulation. How cash rounding works, what states said about tax, and how Rundoo applies it per location."
sources:
  - title: "Penny production cessation FAQs (U.S. Treasury, December 23, 2025)"
    url: "https://home.treasury.gov/news/featured-stories/penny-production-cessation-faqs"
  - title: "Pennies no longer in production: impact on cash transactions and sales taxes (Forvis Mazars, January 27, 2026)"
    url: "https://www.forvismazars.us/forsights/2026/01/pennies-no-longer-in-production-impact-cash-transactions-sales-taxes"
  - title: "Common Cents Act clears Senate (ABA Banking Journal, September 29, 2026)"
    url: "https://bankingjournal.aba.com/2026/09/common-cents-act-clears-senate/"
  - title: "Cash rounding (Rundocs)"
    url: "https://rundocs.com/help/admin-settings/cash-rounding/"
---

On December 23, 2025, the U.S. Treasury said in its penny FAQ that when businesses don’t have pennies to make change, they “may round the final amount of a cash transaction to the nearest five-cent increment”. The Treasury recommends keeping noncash payments “to the exact cent” and continuing to accept pennies and give them out as change while they’re in circulation.

On September 28, 2026, the Senate passed the Common Cents Act by unanimous consent. The bill lets businesses round cash payments up or down to the nearest nickel when they can’t make exact change. It doesn’t apply to checks, credit cards or other noncash payments. [*ABA Banking Journal*] reported September 29 that the House had already approved the Senate’s changes, so the bill went to the President.

If you’re running out of pennies at your hardware store, the part we’d be most careful with is **when your POS does the rounding**. You want to calculate sales tax and get the sale total down to the penny, then round the cash payment. If you round the cart total, you’re doing it before you even know how the customer is going to pay!

## What happens to the sales tax?

Let’s say the sale comes to $152.01 including tax and you collect $152.00 in cash. Who’s out the penny?

In Michigan, the seller is. In its December 8, 2025 guidance, Michigan said sellers can round to the nearest nickel after calculating sales tax, and if they round down, they absorb the difference.

Forvis Mazars summarized Michigan’s guidance along with guidance from several other states in late 2025:

- **Texas (December 1)** allows rounding to the nearest nickel after you’ve added sales tax.
- **Utah (November 10)** lets you choose how you round, provided you clearly disclose the method to customers and only apply it to cash payments.
- **Florida (December 19)** requires you to calculate sales tax to the nearest penny regardless of how you round the cash payment. You also have to tell customers about the rounding.

We’d check your state’s current guidance and talk to your accountant before picking a method. The common thread on sales tax is that you calculate the exact total first and only round the cash payment afterwards.

## Where to set up rounding in your POS

We’ll use Rundoo as an example (Rundoo publishes Hardware Counter). If you’re on another system, the thing to look for is rounding at the **tender** stage, ie when your staff selects how the customer is paying.

In Rundoo, go to **Admin > Locations > General**. Cash rounding is a setting for each location, so if you have five stores and want to turn it on at all five, you’ll have to turn it on five times.

Your options are Off, Nearest, Round up and Round down. Rundoo always shows the sale total down to the penny. When you select cash, you’ll see an additional line just above the total called “Cash Rounding”.

Here’s what you’d collect on that $152.01 sale, using the example from Rundoo’s documentation:

- **Nearest**: $152.00
- Round down: $152.00
- Round up: $152.05

If the customer pays by card or check, or puts it on their charge account, it’s $152.01.

Rundoo calculates sales tax on the exact subtotal before rounding and records the rounding adjustments in a separate account. When you close your drawer, that account should explain the difference between the exact totals on your cash sales and what you actually collected.

## Which way should you round?

Where you have a choice, we’d go with **Nearest**. It’s the neutral option. Always rounding down costs you a little on each cash sale that needs rounding, and we’d expect some complaints if you always round up, eg asking a customer for $152.05 when they can see the total is $152.01.

Whichever way you go, we’d put a sign at the counter explaining how you round. Utah and Florida both specifically address disclosure in their guidance.

## Before you go live

1. Check your state’s latest guidance with your accountant.
2. Choose a rounding method for each location and post the sign.
3. Test cash sales with totals ending in every digit from 0 through 9. Try that $152.01 sale by card, check and charge account too, and make sure it stays $152.01.
4. Close the drawer and check that the differences on the cash sales show up in the rounding account and your sales tax hasn’t changed.
5. Have your staff practice explaining it out loud. If you picked Nearest, all they need to tell the customer is that when you’re out of pennies, cash payments round to the nearest nickel and card payments don’t round at all.
