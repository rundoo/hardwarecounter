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

## The server in the back room

With a browser-based POS like Rundoo, the computer in your back office no longer has to run every register in your store. The POS vendor hosts your database and updates the software, and you need a plan for how you'll check out customers if your internet goes out.

*Note: Rundoo publishes Hardware Counter. We use Rundoo as one of the examples below.*

A lot of independent hardware stores, lumber yards and Garden Centers still keep their POS database on that back office computer, so someone at the store has to take care of backups and software updates. And if that one computer goes down, you can't check out a customer at *any* register.

You can sometimes make the choice of who hosts your database without even changing POS products. According to Rundoo's comparison page, you can run Epicor's BisTrack on your own server or in the cloud on Microsoft Azure. So if you're looking at a proposal for a "cloud" POS, we'd start by asking where your database will live and who will take care of it.

## What Rundoo changes at the counter

For a standard Rundoo checkout station you need a computer that works, a barcode scanner and a Stripe card reader. Of those, Rundoo supplies just the card reader. Per Rundoo's documentation, it's included in your contract and Rundoo orders it, sets it up and ships it to you for go-live. You supply the rest, including a cash drawer and receipt printer if you take cash.

Windows 10 and 11 are the most common operating systems at the counter. Rundoo recommends Google Chrome and supports Microsoft Edge. On macOS and iPadOS, you can use Safari to browse, run reports and do most (but not all) of what you'd do in the POS.

Rundoo releases software updates continuously and says you get the latest version each time you open your browser. You do still need to update the browser itself.

## What you still own

**Internet backup.** Rundoo recommends keeping a cellular hotspot handy. You can use your phone (check what your carrier allows on your data plan) or buy a dedicated hotspot for about $50, according to Rundoo's documentation.

During Hurricanes Helene and Milton in 2024, Rundoo reports that a number of its clients lost Wi-Fi but none lost cell service.

**Checking your data.** Rundoo breaks go-live into three parts: setting up the software, checking the data that came over from your old POS and setting up the hardware. We think the part that's easiest to underestimate is how much work it'll take to verify your customers' balances before you open.

## Questions for any vendor

- Will you host our database or will we still have to maintain a server at the store that we can now access remotely?
- If we lose internet halfway through a sale, what happens to that sale? What do you recommend we have for backup?
- Who decides when to install updates? Could staff come in Monday to find that a screen they just learned has changed?
- Which operating systems and browsers can we use at checkout?
- What data will you bring over and how can we verify customer balances before go-live?
- Which of our computers and other equipment can we keep using and what do we need to buy?

If your server is ten years old, we don't think you need to switch POS systems this month. We'd just price out a replacement server (including backups) alongside a browser-based POS while you still have the luxury of time to compare the two, ie before the server dies on a Saturday.
