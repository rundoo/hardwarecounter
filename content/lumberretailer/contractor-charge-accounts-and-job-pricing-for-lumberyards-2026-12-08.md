---
title: "Contractor Charge Accounts and Job Pricing: Where Yard Software Earns Its Keep"
type: technology
date: 2026-12-08
summary: "Terms, statements, credit limits and price tiers all have to work per contractor and per job. What to check in yard software, with Rundoo as one example."
draft: false
sources:
  - title: "Finance terms (Rundocs)"
    url: "https://rundocs.com/help/accounts-receivable/finance-terms/"
  - title: "Jobs (Rundocs)"
    url: "https://rundocs.com/help/customers-jobs/jobs/"
  - title: "Pricing tiers (Rundocs)"
    url: "https://rundocs.com/help/pricing/pricing-tiers/"
  - title: "Custom prices (Rundocs)"
    url: "https://rundocs.com/help/pricing/custom-prices/"
  - title: "Statements (Rundocs)"
    url: "https://rundocs.com/help/customers-jobs/statements/"
---

A builder has a spec house going up on one street and a remodel underway on another, and expects to get the same contractor pricing at your yard regardless of which job the materials are for.

In Rundoo, the yard software we’re using as an example here, each job has its own pricing tier setting, and the job inherits *none* of its settings from the builder’s account. So if you’ve set up contractor pricing for the builder, you still need to check the pricing on the spec house and the remodel.

Your yard’s top customers buy on account, and you need to be able to track payment terms, credit and pricing for both the contractor and the individual job. We think one of the more useful things to find out in a software demo is **what you’ll have to do over again every time that contractor starts a new job**.

## What makes a customer a charge account customer?

According to Rundoo’s documentation, assigning a finance term to a customer gives them a charge account. There’s no separate switch to turn on charge accounts.

A finance term consists of a date to start counting from and the number of days until payment is due. The date you pick also determines whether you’ll have a statement to send.

- **Net 30 Statement**: Rundoo groups the invoices for the month on a statement and the builder has 30 days from the statement date to pay.
- **Net 7 Invoice**: The 7 days start over with each sale, so each invoice has its own due date. Rundoo doesn’t produce a statement.

If you bill monthly, we’d spend some time in the demo on the last step of billing. Rundoo creates a statement run every month, but **someone at your yard has to send the statements**, either by mail or by email. If nobody sends the statement, you run the risk of not getting paid.

We’d ask to see what your staff will need to do to send the statements and, for the builder above, whether a statement can group activity by job.

## The builder has a $20,000 credit limit and the job has a $1,000 credit limit

In Rundoo, each job belongs to exactly one customer and every customer has a default job, typically called Main Account. If you don’t specify a job on a sale, it goes on Main Account.

Each job has a Settings tab separate from the customer’s. In addition to the pricing tier, you can set financing, statement settings, checkout requirements (eg, Require PO), fee exemptions and tax exemptions there. None of these carry over from the customer.

Let’s say you give the builder a $20,000 credit limit but set a $1,000 limit on the remodel. When your staff selects the remodel in the cart, the sale counts against the $1,000 limit. If the available credit at checkout looks awfully low for a builder you’ve extended $20,000 to, check the job first.

*One distinction: Customer credits are pooled on the builder’s account, not split up by job.*

At checkout, your staff adds the customer to the cart and then selects the job. We’d make sure everyone at the counter knows to check which job they’ve selected **before completing the sale**. Once the sale is complete, you can’t change the job.

When the builder wraps up the remodel, you can mark the job Inactive. You can’t delete it.

## Which price does the builder get?

Each customer in Rundoo gets one pricing tier, eg, Retail or Contractor. There are two ways to set up a tier:

1. **Manual**: You type in a price for each product.
2. **Rule-based**: You pick another tier to base your prices on and apply a rule, eg, a percentage discount off that tier. For a product the rule doesn’t cover, Rundoo uses the Tier 1 price.

Now let’s say you’ve agreed to a special price on a product for the spec house only. You can set a custom price for the builder and narrow it to that job. **An active custom price takes precedence over the tier price in the cart.**

You can also set a custom price for all customers with a particular tag, and rather than setting it product by product, you can set it for an entire vendor, department or class.

## What we’d ask a yard software vendor to show us

We’d use the same builder with the same two jobs for the whole demo, starting with both jobs getting identical contractor pricing.

1. Where do we set payment terms, credit limits and finance charges for the builder? Which of those can we also set for each job?
2. If we change a setting on the builder’s account, which jobs get the change automatically and which do we have to update ourselves?
3. Can a monthly statement group the builder’s invoices by job? Once the statement run is ready, what do we have to do to get it in the builder’s hands?
4. Give the builder a special price on a product for the spec house. Add that product to the cart for the spec house and then for the remodel. Which price wins out over the contractor tier, and on which job?
5. Can we export all the jobs with their settings so we can check what we’ve set up for every builder at the yard?
