---
title: "Co-op and Distributor Integrations: Where a POS Saves Receiving Time"
type: technology
date: 2026-10-14
summary: "For hardware and paint stores, ordering and receiving through Orgill, Do It Best, True Value and Benjamin Moore is the daily grind. What the integrations do, and how to compare vendors."
sources:
  - title: "Q&A Thought Leadership: From Data to Decisions (The Hardware Connection, October 13, 2026)"
    url: "https://thehardwareconnection.com/qa-thought-leadership-from-data-to-decisions"
  - title: "Orgill EDI (Rundocs)"
    url: "https://rundocs.com/help/integrations/orgill-edi/"
  - title: "Do It Best (Rundocs)"
    url: "https://rundocs.com/help/integrations/do-it-best/"
  - title: "True Value (Rundocs)"
    url: "https://rundocs.com/help/integrations/true-value/"
---

In an October 13 Q&A with The Hardware Connection, Rundoo co-founder and CEO Nick Hershey identified an early blind spot: "the critical role that distributors, manufacturers and buying co-operatives play."

Hershey said Rundoo had either completed integrations or was working on them with distributors Orgill and House-Hasson, manufacturers Benjamin Moore and PPC, and buying co-operatives ALLPRO and Ace.

*Disclosure: Rundoo publishes Hardware Counter.*

If your POS doesn't talk to your co-op, you know how much of the same information your staff ends up typing over and over again: SKUs, UPCs, costs and, when the truck comes in, what was on the truck.

If you're comparing POS systems, we'd pay particular attention to **what comes back from the co-op after you send a purchase order**. A POS that lets you send the PO electronically may still leave your staff typing in what came on the truck.

## What counts as an integration?

We found four different styles of connection in Rundoo's documentation, all under the heading of “integration.” How much of the work the POS does for you varies quite a bit.

### Orgill EDI

You can send a purchase order to Orgill electronically in a format called EDI 850 instead of (or in addition to) emailing a PDF.

When Orgill ships, you get a notification inside Rundoo that you have a pending EDI shipment. With one click, a staff member can attach the shipment to a draft PO and Rundoo fills in the vendor, product lines and quantities.

Orgill dealers need an EDI account. If your store hasn't used EDI before, Rundoo Support starts the thread with Orgill to get you set up.

### True Value

Rundoo uses True Value's EZ Connect service to send purchase order files and get shipment files back via SFTP. The shipment files come into the POS as inbound POs already marked *Ordered* and ready to receive.

You'll need an existing EZ Connect account.

### Do It Best

Rundoo pairs your vendor record with the Do It Best catalog and your member account. Each location in Rundoo gets its own member number, and Rundoo Support completes the pairing on the Do It Best side.

You can search the co-op catalog from inside the POS and pull in products without typing in SKUs. The documentation we reviewed focuses on pulling in products and placing purchase orders, so if you're a Do It Best member, we'd ask to see what happens when the truck arrives.

### Benjamin Moore

The Benjamin Moore integration includes catalog sync, purchase orders by email or EDI, and rebate reporting. We cover that integration elsewhere on Hardware Counter.

## What we'd ask in a POS demo

Whether you're looking at Rundoo or another system, we'd start by asking which of your co-ops the POS works with and what's live today, what's in progress and what's planned. If you run two locations, ask to see how the integration works for both.

Then walk through a purchase order with the POS vendor:

1. **Catalog:** Can staff search the co-op catalog inside the POS or is it a one-time import?
2. **Ordering:** Can you send the PO to the co-op electronically?
3. **Shipment:** When the co-op ships, does it send a file back to the POS with what it shipped?
4. **Receiving:** Which fields on the PO does the POS fill in from that shipment file?
5. Who gets the co-op side of the connection set up, you or the POS vendor?

That last question is worth asking before you pick a go-live date. None of these connections work without the requisite account on your end, and Rundoo's documentation identifies the co-op side of setup as a source of delays.

Hershey's advice on switching systems: "Before you sign a contract, map out the journey from today to the go-live day."

We'd bring a real invoice from your co-op to the demo and ask the POS vendor to walk you through receiving that shipment. Watch for any number on the invoice that someone has to type in again.
