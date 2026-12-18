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

Rundoo makes the system used as the example below.

## One contractor, several jobs

A yard's best customers buy on account across more than one project. The builder has a spec house on one street and a remodel on another, wants each tracked, and expects the same contractor price on both. Yard software has to carry terms, credit and pricing at two levels, the contractor and the job.

## Terms decide who is a charge account

In Rundoo, a finance term combines a reference date and a number of net due days. Statement terms, such as Net 30 Statement, roll a month of invoices into one statement and start the clock on the statement date. Invoice terms, such as Net 7 Invoice, start the clock on each sale and produce no statement. Rundoo's documentation says the finance term is what makes a customer a charge account. There is no separate toggle.

## Statements

Rundoo generates a statement run once a month, but sending it is a manual step. Its documentation says the run is generated for you and you send it, by mail or by email. Check how any system handles that step, since a statement that never goes out is a bill that never gets paid.

## Jobs carry their own settings

This is the detail that catches people. In Rundoo, a job belongs to exactly one customer, and every customer has a default job, usually named Main Account, for untagged sales. A job has its own settings tab, and those do not inherit from the parent. The documentation lists financing, pricing tier, statement settings, checkout requirements such as Require PO and fee and tax exemptions.

So a job can carry a $1,000 credit limit while its parent sits at $20,000, and a sale tagged to the job draws against the job's limit. If a contractor shows less available credit than expected, the documentation says to check the job first. Customer credits are the exception: they pool on the parent.

The job is picked on the cart after the customer is attached. It cannot be changed on a completed sale, and jobs cannot be deleted, only set to Inactive.

## Price tiers and exceptions

Rundoo assigns each customer one pricing tier, such as Retail or Contractor. Tiers are either manual, with a price typed per product, or rule-based, derived from a reference tier by a rule like a percentage off. Where a rule does not cover a product, that product rings at the Tier 1 price.

Per-customer exceptions are custom prices. They can target one customer, narrowed to a job, or every customer with a tag, and they can cover one product or a vendor, department or class. At the cart, an active custom price wins over the tier.

## What to ask

- Can terms, credit limits and finance charges be set per customer and per job?
- Does a setting on the contractor cascade to the jobs, or must you repeat it?
- Can a statement group activity by job?
- What does the price rule hierarchy look like when a contractor has a tier and a special price?
- Can you export every job with its settings to audit them?
