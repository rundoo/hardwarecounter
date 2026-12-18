---
title: "Receipt Printing Without Drivers: What CloudPRNT Means for a Browser-Based POS"
type: technology
date: 2026-10-09
summary: "Receipt printers are a common reason a POS move stalls. How network and cloud-connected printing works, what Star Micronics and Rundoo announced, and what to ask about printers."
sources:
  - title: "Rundoo and Star Micronics Take the Hardware Headache Out of Modernizing Independent Retail POS (Star Micronics, October 8, 2026)"
    url: "https://starmicronics.com/blog/rundoo-and-star-micronics-take-the-hardware-headache-out-of-modernizing-independent-retail-pos/"
  - title: "Printer setup (Rundocs)"
    url: "https://rundocs.com/help/hardware/printer-setup/"
  - title: "Hardware setup (Rundocs)"
    url: "https://rundocs.com/help/hardware/hardware-setup/"
---

On October 8, 2026, Star Micronics announced in a partner release with Rundoo that its TSP143IV receipt printer connects to Rundoo POS through CloudPRNT and StarIO.Online. Staff can print a receipt from any device running Chrome (including a phone or tablet) to the store's Star printer without installing a printer driver on that device. Online orders can print automatically as they come in.

“Rundoo is a great example of what cloud-connected printing can make possible,” said Christophe Naasz, Star's global director of business development.

*Disclosure: Rundoo publishes Hardware Counter.*

## How does a receipt get from your browser to the counter?

There's no simple way for a browser on its own to talk to the thermal receipt printer sitting on your counter. Older systems got around this by installing a printer driver at each register, running a print server or keeping a utility running in the background. When one of those stopped working, you had a customer standing there waiting for a receipt.

With CloudPRNT, the printer connects to your network and checks the cloud for new print jobs. So when you submit a receipt from your phone, it's the printer that goes looking for the job.

Star describes StarIO.Online as a fully managed cloud printing service. It connects cloud applications to Star printers so each POS vendor doesn't have to build its own printing infrastructure.

“Our merchants can focus on learning a better way to run their business instead of worrying about printer drivers, print servers, or complicated setup,” said Titus Capilnean, Rundoo's head of marketing.

## What changes at your store

The biggest benefit we see for an independent hardware store is fewer moving parts at the counter. If you have three registers, you don't need three separate printer installs. And if a staff member takes a phone out for a curbside pickup, they can print a receipt on the same printer the staff at the counter are using.

You could also have online orders print in the stockroom as they come in, even when everyone at the counter is busy checking out customers.

There's still some setup to do on the printer itself. For the TSP143IV, Rundoo's standard receipt printer, you use the Star Quick Setup Utility to connect the printer to your network, enable CloudPRNT and register the printer with StarIO.Online.

The receipt printer also controls the cash drawer (a CD4 model). Rundoo's documentation spells out a detail that's easy to miss: the drawer plugs into the receipt printer, not the computer, and the cable can be directional. If there's an end marked for the drawer, that end has to go into the drawer.

## What about labels?

Labels are a separate printing setup. For example, Rundoo supports printing labels from a phone using Zebra mobile printers connected over Bluetooth. Desktop label printers have different setup requirements.

## What we'd ask during a POS demo

If you're comparing browser-based POS systems, we'd ask each vendor to show you how to print a receipt and walk you through what has to be installed at each register.

- Which receipt printer models do you support?
- Do I need a driver or any other software at each register? Do I need a print server?
- Can I print a receipt from a phone? How about a tablet?
- Can web orders print automatically as they come in?
- How does the cash drawer open?
- If the printer stops printing, who figures out what's wrong: you, the printer maker or me?

We'd buy the printer *after* the demo, not before. Check that the exact model you're buying is on your POS vendor's list of supported printers.
