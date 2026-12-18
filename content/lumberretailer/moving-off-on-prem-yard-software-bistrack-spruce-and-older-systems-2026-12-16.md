---
title: "Moving Off On-Prem Yard Software: What Carries Over and What You Rebuild"
type: technology
date: 2026-12-16
summary: "Leaving BisTrack, Spruce or another older yard system is mostly a data question. What to check before you commit, with Rundoo's migration pages as one example."
draft: false
sources:
  - title: "Switch from Epicor BisTrack to Rundoo (Rundoo comparison page)"
    url: "https://rundoo.ai/switch/bistrack/"
  - title: "Switch from ECI Spruce to Rundoo (Rundoo comparison page)"
    url: "https://rundoo.ai/switch/spruce/"
  - title: "Customer imports (Rundocs)"
    url: "https://rundocs.com/help/customers-jobs/customer-imports/"
---

On its page comparing Rundoo with BisTrack, Rundoo quotes a store that had “invested too much into Bistrack to consider switching.”

If you’ve got years of sales history in BisTrack, your staff knows how to use it and you’ve figured out how to handle some pretty unusual jobs in it, we think that’s a reasonable concern. And you may be perfectly happy with a lot of what your software does today. Rundoo itself describes Spruce as capable software for lumber and building supply yards.

So how much of that investment carries over if you switch?

We looked at what Rundoo says it can bring over from BisTrack and Spruce. One example that surprised us: coming from Spruce, you can bring over all six price levels on a product. Coming from BisTrack, you get one Retail price.

There’s a caveat on Rundoo’s BisTrack page we’d want to know up front: “We haven't migrated a store from BisTrack yet.”

## What carries over depends on what you’re coming from

One thing we like about Rundoo’s comparison pages is that you can look up your current system and see, field by field, what Rundoo says it can read. We’d ask for the same list in writing from any software vendor you’re considering.

Here’s what Rundoo lists for **BisTrack**:

- **Products**: Department, manufacturer code, bin location, average cost (last cost if there’s no average cost), on-hand quantity and one Retail price.
- **Customers**: Contacts, credit limit, price profile and address.
- Vendors
- Customer balances with detailed aging
- Sales history

Notice that a customer’s *price profile* comes over but the contractor price tiers themselves don’t. You’ll need to set those up with your implementation manager, along with units of measure and jobs.

Coming from **Spruce**, Rundoo also lists:

- Barcodes by unit and all six price levels
- Base, sell, price and receive units of measure
- Jobs under each contractor’s account
- Financing terms and finance charges

Even with all six price levels coming over from Spruce, if you’ve set up pricing rules specific to a customer, you’ll need to set those up again with your implementation manager.

## Check the money first

We’d be more concerned about getting the opening balances wrong than we’d be excited about the savings from any new feature. The former could cost you more than you save on the latter.

Rundoo says it can bring over customer balances with detailed aging from both BisTrack and Spruce, and that you get to review your data in a sandbox before you go live. We’d run an aging report in your old system, pull up the new aging report beside it and go through them customer by customer. Check both how much each contractor owes you and how long they’ve owed it.

*One note if you’re making corrections by spreadsheet:* Rundoo’s customer import documentation says to start with a fresh export of your customers. On a row you’re updating, a blank cell will overwrite what’s already there.

## How many yards have you moved off our system?

We’d ask every vendor this question, particularly if you build trusses or sell configured products. Rundoo notes on its BisTrack page that BisTrack supports truss and component manufacturing. If you build trusses in BisTrack today, we’d want to see the prospective vendor walk through how you’d do that in the new system before you sign.

And we’d bring some work to the demo:

- An estimate with three phases
- A contractor with four jobs
- A mixed-length tally

Have the vendor work through each one with you the way your staff does it today. You’d much rather find out in the demo that you need to rebuild all the jobs under a contractor’s account than after you’ve shut off BisTrack.

## If the goal is to get rid of the server

If you’ve got a server in the back office running BisTrack and you’d like to get off it, you may not need to switch software at all. According to Rundoo’s comparison page, BisTrack is available both on-premises and in the cloud on Microsoft Azure.

Rundoo is web-based, ie you open it in a browser and there’s nothing to install. We’d compare the two options on what you actually want to be able to do, eg get updates without having to install them yourself and access the software from any of your yards.

## What gets done before go-live?

Rundoo describes the switch from either system in three steps:

1. A dedicated implementation manager starts working with your team.
2. Rundoo moves your data over and verifies that the parts of your business that depend on that data work in the new system.
3. Rundoo trains your staff before you go live and helps you through go-live.

On Rundoo’s Spruce page, a yard that recently switched reported that its major workflows were working on day one. The yard was still figuring out permissions and printing after that.

We’d use the time in the sandbox to go back through the examples from the demo, this time with your staff and your data. Have a staff member pull up that contractor with four jobs, put the mixed-length tally on the right job and see what price the contractor gets.
