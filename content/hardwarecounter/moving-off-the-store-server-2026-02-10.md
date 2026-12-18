---
title: "Moving Off the Back-Room Server: What Changes When Your POS Runs in a Browser"
type: technology
date: 2026-02-10
summary: "Many independent stores still run POS software on a server in the back office. What moving to a web-based system changes for hardware, backups and outages, with Rundoo as one example."
sources:
  - title: "Hardware setup (Rundocs)"
    url: "https://rundocs.com/help/hardware/hardware-setup/"
  - title: "Browser and OS requirements (Rundocs)"
    url: "https://rundocs.com/help/integrations/browser-and-os-requirements/"
  - title: "Offline mode (Rundocs)"
    url: "https://rundocs.com/help/hardware/offline-mode/"
  - title: "Go-live (Rundocs)"
    url: "https://rundocs.com/help/getting-started/go-live/"
  - title: "Switch from Epicor BisTrack to Rundoo (Rundoo comparison page)"
    url: "https://rundoo.ai/switch/bistrack/"
---

You can now run your POS in a browser and have your POS vendor host your data, so you no longer need a computer in the back room for all your registers to connect to.

A lot of independent hardware, lumber and garden stores still have that computer in the back room. It houses your database, you're responsible for backing it up and keeping it up to date, and if it goes down, so does every register in the store.

One tricky part of shopping for a replacement is that **“cloud” means different things depending on how the vendor sets you up**. Some vendors offer a combination of cloud and on-premises software. And according to Rundoo's comparison page for Epicor BisTrack, you can get BisTrack on Microsoft Azure or run it on your own server. Same product, both options.

So we'd start by asking the vendor where *your* database will live and whether you'll still have a server to maintain at the store.

*Disclosure: Rundoo publishes Hardware Counter. We're using Rundoo as an example of a browser-based POS below.*

## What stays at the counter?

With Rundoo, a standard register station consists of a computer, a barcode scanner and a Stripe card reader. If you take cash, you'll also need a receipt printer and a cash drawer.

According to Rundoo's documentation, the card reader is included in your contract, and Rundoo orders it, configures it and ships it to you for go-live. You're responsible for sourcing the rest of the hardware.

Windows 10 and 11 are common setups. Rundoo recommends Google Chrome and also supports Microsoft Edge. If you're on a Mac or an iPad, Rundoo supports Safari for browsing, reporting and *most* POS workflows.

There's no local server to patch. Rundoo updates the software continuously, so according to its documentation, each time you open Rundoo in your browser you're running the latest version. You do still need to keep the browser itself up to date.

## What happens if the internet goes out?

With a browser-based system like Rundoo, you need an internet connection to check out a customer. So where you used to need a backup of the database in the back room, now you need a backup way to get online at the counter.

Rundoo recommends using your phone's hotspot or buying a dedicated hotspot (about $50 according to Rundoo's documentation). Check with your carrier first, as data plans vary in how much you can use your phone as a hotspot.

One example from Rundoo's documentation: during Hurricanes Helene and Milton in 2024, multiple clients lost Wi-Fi, but none lost cell service. We'd still want to know how good the cell signal is at your particular counter before counting on it as a backup.

## Before you open on the new system

One piece of the switch we think owners often underestimate is the work of confirming that **each customer owes you what the new POS says they owe you**.

Rundoo breaks go-live into three stages:

1. Set up the system.
2. Confirm the data that came over from your old system.
3. Configure the hardware.

For that second step, if you have customers who buy on charge accounts, ask the vendor to walk you through how you'll compare the balances in the new system with the balances in your old one. You'll want to finish that comparison *before* you open for business on the new POS.

## What we'd ask each POS vendor

- **Who hosts my database?** Are you hosting it for me or am I getting remote access to a server I still have to maintain at the store?
- If the internet goes out in the middle of a sale, what happens to that sale? What do you recommend I use for backup internet?
- Who updates the POS and when? Could my staff come in Monday morning to a different checkout screen than the one they used Saturday?
- Which browsers and operating systems do you support at the register?
- What data will you bring over from my current POS and how will we check customer balances before go-live?
- Of the hardware I have at each register today, what can I keep and what do I have to replace?

If you've got a 10-year-old server in the back room and it's working fine, we don't think you need to switch POS systems tomorrow. But we'd price out replacing that server and backing it up and compare that with the cost of running a browser-based POS while the server's still working.

You don't want to be doing that math on a Saturday morning with every register down.
