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

Hardware Counter is published by Rundoo. Rundoo is one example below, next to other systems.

## The server in the back room

A lot of independent hardware, lumber and garden stores still run their POS on a computer in the back office that every register talks to. It holds the database, it needs backups, and someone has to remember to update it. When it fails, every register fails with it.

The alternative is software that runs in a browser and keeps its data hosted by the vendor. Some vendors straddle both worlds. Epicor's BisTrack, for example, is described on Rundoo's comparison page as available in the cloud on Microsoft Azure or on-premises, so the choice can be made inside one product. The point is that "cloud" is a spectrum, so ask which one you are buying.

## What Rundoo changes at the counter

Rundoo runs in a browser, so the register station is plain hardware. Its standard terminal package is a working computer, a barcode scanner and a Stripe card reader. Rundoo's documentation says the contract covers the card reader, which it orders, configures and ships as part of go-live. Everything else is gear you source. A receipt printer and cash drawer are added for cash sales.

The browser rule is simple: Rundoo recommends Google Chrome, also supports Microsoft Edge, and supports Safari on macOS and iPadOS for browsing, reporting and most POS flows. Windows 10 and 11 are the most common setups. There is no server to patch. Rundoo's documentation says opening the browser puts you on the latest version, that it ships updates continuously, and that browsers should be kept current.

## What you still own

Moving off a server does not remove all local risk. Your internet connection becomes part of the checkout line. Rundoo's guidance is to keep a cellular backup, either a phone hotspot or a dedicated hotspot that its documentation prices at around $50, and to remember that carrier data plans differ on hotspot use. Rundoo's documentation reports that during Hurricanes Helene and Milton in 2024, a number of its clients lost Wi-Fi, but none lost cellular signal.

The other local job is the migration. Rundoo says its go-live has three stages: set up the system, confirm the migrated data, and configure the hardware. Confirming customer balances before opening is the step owners tend to underestimate.

## Questions for any vendor

- Is the system hosted by the vendor, or is it a server you maintain with remote access added?
- What happens to a sale when the internet drops, and what does the vendor recommend as backup?
- Who updates the software and when? Does a Monday update change a screen your staff just learned?
- Which browsers and operating systems are supported on the register?
- What does the vendor migrate, and how do you check balances before you go live?
- What hardware do you keep, and what do you replace?

A store with a ten-year-old server does not have to move this month. But it is worth pricing the server's replacement and its backups against a browser-based system before the hardware dies on a Saturday.
