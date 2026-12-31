---
date: 2026-12-31
slug: ups-for-servers
title: "UPS for servers: how to choose the right size and type"
metaTitle: "UPS for Servers: Size, Runtime and Type Explained"
description: "How to size a UPS for servers and network gear: VA vs watts, a 5-step calculation with an example, runtime, and online vs line-interactive."
excerpt: "Size by watts, not VA. A five-step calculation with a worked example, plus how to choose between an online and a line-interactive UPS."
keyword: ups for server
topic: Servers and power
icon: battery
---
The power drops for ten seconds. The lights come back, but the servers are still restarting, and someone is already at your desk asking whether the data is safe.

A UPS (uninterruptible power supply) is the battery that stops those ten seconds turning into a lost day. Here is how to size one without paying for capacity you'll never use.

## The short version

- Size by watts first, and leave 20 to 25% spare.
- Choose an online UPS for important servers, storage, or a site with poor power or a generator.
- Choose line-interactive for network cabinets and small closets on fairly stable power.
- Plan for 5 to 15 minutes of runtime if all you need is a clean shutdown.

## List what has to stay on

Write down every device that matters: servers, NAS, switches, router, firewall. Leave out printers and spare monitors, because each extra device shortens the runtime.

Then decide what the battery is for. Shutting down safely, bridging the gap until a generator starts, and working through a long cut are three different jobs, and they need three different battery sizes.

## VA vs watts

Every UPS carries two ratings. Watts are the real power your equipment uses. Volt-amps (VA) are the apparent power. The power factor links them:

**Watts = VA x power factor**

A 1500 VA UPS with a power factor of 0.9 supports 1350 W. Another 1500 VA model may support only 900 W. Same number on the box, very different machine.

Your load has to stay under both ratings. Most modern servers have a power factor near 1.0, so you normally hit the watt limit first. Never buy on VA alone.

## Work out the size in five steps

1. List your devices.
2. Find the real watts for each. A plug-in power meter, a metered PDU or the server's own management screen is best. The label on a power supply shows its maximum, which is usually far above what it draws.
3. Add them up.
4. Divide by 0.8, which keeps the UPS at 80% load or less.
5. Check the maker's runtime chart for that exact model at your load.

### Example: a small office rack

These loads are samples to show the method. Measure your own.

| Device | Load |
|---|---|
| 2 application servers, 350 W each | 700 W |
| NAS | 100 W |
| Network switch | 60 W |
| Firewall | 40 W |
| Router | 20 W |
| **Total** | **920 W** |

920 ÷ 0.8 = **1150 W**

So you need a UPS rated for at least 1150 W. A 1500 VA model rated at 1350 W fits. A 1500 VA model rated at 900 W would be overloaded from the first minute.

Adding a server next year? Put it in the sum now.

## How much runtime do you need?

- **5 to 15 minutes** is enough for a clean shutdown in many small setups.
- **Generator sites** need the start-up time plus a margin. Time your generator, don't guess.
- **30 minutes or more** means a UPS that accepts external battery packs.

You can make a rough estimate:

**Hours = (battery Ah x battery volts x efficiency) ÷ load in watts**

Treat the result as optimistic. Batteries deliver less when drained quickly, and they weaken with age.

## Online or line-interactive?

| | Line-interactive | Online (double conversion) |
|---|---|---|
| How it works | Corrects voltage swings, switches to battery when needed | Runs your devices through its inverter all the time |
| Switch to battery | A very short break | No break |
| Price | Lower | Higher |
| Heat and noise | Less | More |
| Good for | Network cabinets, small closets | Servers, storage, unstable power |

Whichever type you buy, look for **pure sine wave** output. Some cheap models give a stepped wave that server power supplies don't like.

Where the voltage dips often, or the site runs on a generator for hours, go online. Ask the supplier to confirm the UPS and the generator work together before you pay.

## Lead-acid or lithium-ion batteries?

Lead-acid costs less and is still the common choice. Expect to replace the batteries every 3 to 5 years.

Lithium-ion is lighter and lasts longer. Eaton [quotes a 10 to 15 year service life](https://www.eaton.com/us/en-us/products/backup-power-ups-surge-it-power-distribution/backup-power-ups/lithium-ion-batteries-/lithium-ion-ups-faq.html) for its lithium-ion UPS batteries, against 3 to 5 years for lead-acid. It costs more on day one.

Heat shortens the life of any battery. A UPS in a closet with no air conditioning over a Gulf summer won't reach those figures.

## Features worth paying for

- **Automatic shutdown.** Software or a network card tells the server or NAS to shut down properly. Check that it supports your operating system.
- **A network card.** It emails you when the power fails, even if nobody is in the office. Often sold separately.
- **Replaceable batteries.** You change the battery and keep the UPS.
- **The right sockets.** Check the plug type, how many outlets are battery-backed, and the height and weight if it goes in a rack.

## Common mistakes

- Buying by VA and ignoring watts.
- Filling the UPS to 100% on day one.
- Protecting the server but forgetting the switch, so nobody can reach it.
- Never testing the shutdown.
- Finding out the battery is dead during a power cut.

## Frequently asked questions

### What is the difference between VA and watts?

Watts are the power your devices really use. VA is the total the UPS has to handle. Your load must fit under both.

### Is a line-interactive UPS good enough for a server?

For one small server on stable power, yes, if it has pure sine wave output. For anything the business can't run without, choose online.

### Can a UPS run my server all day?

Not at a sensible price. Use the UPS to bridge the gap and a generator, or a properly designed battery system, for the long cuts.

### Does a NAS need a UPS?

Yes. A power cut in the middle of a write can damage files. Connect the NAS to the UPS and turn on automatic shutdown. RAID protects you from a failed drive, not from a power cut, and it is not a backup.

### How often should I test a UPS?

Twice a year is a reasonable habit for a small office. Run the shutdown for real, at a quiet time, and note how long the battery lasted.

## Ask us to size it

Send us your device list with watts and the runtime you want, and we will quote a UPS that fits. [Ask for a quotation](/get-quote), call +971 4 252 8481 or email info@hamtos.com. We can price the [network switches](/category/network-switches) and [routers](/category/routers-firewalls) that sit beside it on the same quote.
