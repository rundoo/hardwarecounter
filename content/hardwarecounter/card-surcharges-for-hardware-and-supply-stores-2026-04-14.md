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

Visa requires you to notify your acquirer 30 days before you start adding a surcharge to card sales. Visa also links to sample signs for your customers on its business page. One thing we couldn't find in the readable text on that page when we checked was the rate cap, so confirm the current cap with your processor.

If you run a hardware store and have contractors putting four-figure purchases on a card, you can see the appeal of recouping some of the card fees on your income statement. Whether you can add a surcharge, and how much you can charge, depends on your card network, your state and your processor.

## Check your state first

At last check, Rundoo's documentation listed Connecticut and Massachusetts among the states that prohibit card surcharges. In states that allow them, you may still have to post specific signs or cap the percentage you charge. Check the law in each state where you have a store before you turn anything on.

If your state prohibits surcharges, Rundoo's advice is to set the rate to 0% and absorb the card fees.

For stores in Canada, Rundoo's documentation puts the cap at 2.4%.

*Disclosure: Rundoo publishes Hardware Counter. It's one of the POS systems we cover.*

## What to look for in your POS

We'd look for a few things in any system:

1. **You set the rate.** You want one rate you can adjust yourself so if the cap comes down, you can lower the rate.
2. **The fee gets its own line on the receipt.** Your customer should be able to see how much they paid and what they paid it for.
3. Cash, checks and purchases on a charge account don't get a card surcharge.
4. Staff can waive the fee for a single sale. And if you have a contractor you never want to charge the fee, you can exempt that customer rather than asking staff to remember every time they come in.

### How it works in Rundoo

Under **Admin > Communications**, the surcharge is off by default. To turn it on you have to enter a rate. Rundoo accepts 0% to 4%, including decimals, so if your cap is 2.4%, enter `2.4`. The fact that the software accepts 4% doesn't mean you're allowed to charge 4%.

The rate applies to the entire company. You can't set a different rate by location or by sale. If you have stores on both sides of a state line, we'd check the rules on both sides before picking that company-wide rate.

The fee applies only to the Card tender, so it doesn't apply to gift cards or ACH either. A checkbox on the cart waives the fee for one sale, and a toggle on the customer exempts them permanently.

On the receipt, **“Card fee (N%)”** prints between sales tax and the total. Rundoo's documentation describes that line as the disclosure most state laws require. Check separately what signs your state requires at the store.

There's another toggle for whether to charge sales tax on the fee itself. It defaults to off and Rundoo won't turn it on automatically. The answer depends on your jurisdiction, so ask your accountant. Compliance is up to your store, not Rundoo.

## Before you charge a customer

- Read your processor agreement and Visa's notification rule, confirm the current cap with your processor and send the required notice. For Visa, give your acquirer the full 30 days.
- Check your state law and put up signs at the door and at the counter.
- Ask your accountant whether the surcharge is taxable where you operate.
- Run a test sale and read the receipt. If you sell to contractors, take a look at how the fee shows up on their invoices, too. Check what happens to the fee when you issue a refund.

We'd treat a card surcharge as a pricing decision. If you decide to start charging it, tell your regulars before they find out from the bottom of a receipt.
