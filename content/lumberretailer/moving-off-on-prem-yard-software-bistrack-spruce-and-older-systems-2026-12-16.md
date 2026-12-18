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

Rundoo is one example below, next to other systems.

## Start with what you would lose

Yards stay on older software for good reasons: years of history, trained staff, odd jobs it handles. Rundoo's own BisTrack page quotes one store that said it had "invested too much into Bistrack to consider switching." Rundoo's Spruce page calls Spruce capable lumber and building supply software. The question for any yard is not whether the old system works but what the next one would carry over.

## Ask for the field list

Vendors should be able to say which records they read from your old system. Rundoo's pages list them by system.

For BisTrack exports: products with department, manufacturer code and bin location, average cost (last cost if there is no average), inventory on hand, customers and contacts with credit limit, price profile and address, vendors, customer balances with detailed aging, and sales history.

For Spruce: also barcodes by unit, all six price levels, base, sell, price and receive units of measure, jobs under the contractor's account, and financing terms and finance charges.

The gaps are the useful part. Rundoo's BisTrack page says contractor price tiers, units of measure and jobs are set up with an implementation manager rather than imported. The product import loads one Retail price, not the tiers. On Spruce, customer-specific price rules are set up with the implementation manager rather than imported. Get the same list in writing from any vendor.

## Check the money first

A new system that opens with wrong balances costs more than any feature saves. Both Rundoo pages list customer balances with detailed aging as importable. Ask to see old and new aging reports side by side before go-live. Rundoo's pages say you review the data in a sandbox first.

## Know the limits of the vendor's experience

Rundoo's BisTrack page says plainly: "We haven't migrated a store from BisTrack yet." It also says BisTrack covers truss and component manufacturing, so a yard that builds trusses or relies on configured products should show the vendor how that works before signing. Ask how many yards it has moved off your system.

## Cloud versus on-premises

Rundoo's comparison page says BisTrack is available in the cloud on Microsoft Azure or on-premises, and describes Rundoo as web-based, opened in a browser without installing it. If your old system is on a server in the back office, the practical gains to ask about are updates that do not need an install and access from any yard.

## Plan the cutover

Rundoo's pages describe three steps: a dedicated implementation manager works with your team, the vendor migrates your data and verifies the workflows you depend on, and your team is trained before launch with support through go-live. The Spruce page adds that major workflows worked on day one for a recent switcher, with permissions and printing refined afterward.

If you update customers by spreadsheet afterward, Rundoo's customer import documentation says to start from a fresh export, because blank cells on an update row overwrite what is there.

## Bring a hard example

Take the vendor the estimate with three phases, the contractor with four jobs and the mixed-length tally. Find the gap in the demo, not after the old system is off.
