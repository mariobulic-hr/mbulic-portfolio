---
title: 'Krunica: a prayer app with no framework, no backend and no build step'
subtitle: What I learned building a rosary counter as a plain Progressive Web App
publishedDate: '2026-12-09T18:30:00.000Z'
updatedAt: '2026-12-09T17:30:00.000Z'
status: published
---

<!--
  DRAFT. Things to do before publishing:
  - Replace the first section with your own "why": who you built it for, what annoyed you
    about the existing apps. The rest is written from the code and README and should hold.
  - Set publishedDate to the real date.
  - Optional: a screenshot or short screen recording of pulling a bead.
-->

## Why I built it

<!-- Your paragraph goes here. One or two honest sentences beat anything I can invent. -->

Krunica is a tap-to-pray bead counter for the Croatian market, live at
[krunica.app](https://krunica.app). You pick a tradition, tap anywhere to pull the next bead,
and the prayer text sits on the left with the mystery inserted after "Isus" the way it is
prayed here. It installs on Android and iPhone from the browser and works fully offline.

This post is about the technical side: why it is a plain web app and what that bought me.

## The constraints I set myself

- **No framework.** Vanilla JavaScript modules, hand-written CSS, one HTML file.
- **No build step.** What is in the repo is what the browser runs. `python3 -m http.server`
  is the whole local dev setup.
- **No backend.** Nothing leaves the phone. Progress, completion counts and settings are
  saved in `localStorage` per variant.
- **Offline first.** A service worker caches the app shell (HTML, CSS, JS, fonts, icons) so
  the app opens on a plane or in a church basement.

The whole app is about 1,900 lines: roughly 800 of UI code, 480 of prayer variants and 580
of CSS. The beads themselves are pure CSS, including the materials (turquoise, lapis, pearl,
wood, onyx, wool), which are gradients and a veining layer rather than images.

## One tap = one step

The core data model is simple enough to fit in a sentence: a variant is a function that
returns a list of steps, and one step is one tap. A step says which bead you are on, which
prayers to show, which group it belongs to (a decade, say) and its position in that group, so
the big counter can read "7 od 10".

That made adding traditions cheap. The Marian rosary, the Divine Mercy chaplet, the peace
rosary from Medjugorje, the Franciscan crown, the Seven Sorrows, the chaplet of St Michael,
the Orthodox prayer rope and a free-count mode are all the same shape: a `build()` that
returns steps. The UI does not know or care which one it is rendering.

## The liturgical calendar is the interesting bit

The Marian rosary has four sets of mysteries, and which set you pray depends on the weekday.
Monday and Saturday joyful, Tuesday and Friday sorrowful, Wednesday and Sunday glorious,
Thursday luminous. Sundays are the exception: in Advent you pray the joyful mysteries and in
Lent the sorrowful ones.

So the app has to know when Advent and Lent are. Advent is easy: the Sunday between
27 November and 3 December. Lent is not, because it hangs off Easter, and Easter moves. The
app computes Easter with the anonymous Gregorian algorithm (a dozen lines of integer
arithmetic), takes 46 days back for Ash Wednesday, and that is the whole calendar. No
library, no API call, no date table to maintain.

There is also a Lauretan litany appended in May and October, because that is the custom,
and it is a setting, because not everyone wants it.

## What a PWA gets you, and what it does not

**Gets you:** one codebase for Android and iPhone, install from the browser with no store
review, instant updates (bump the service-worker version, push, done), and a privacy story
that is true by construction because there is no server to send anything to.

**Does not get you:** a store listing, which is where many people look for apps. The plan
for that is to wrap the same folder with Capacitor or a Trusted Web Activity when it is
worth it. No code changes needed, because the app already assumes it is running on a phone.

A few small things turned out to matter more than I expected: the screen wake lock so the
display does not go dark mid-decade, haptic feedback on each bead (with a soft click sound as
the fallback on iOS, where vibration is not available to web apps), and swipe as an
alternative to tap because some people hold the phone differently when praying.

## Hosting

The app is a folder of static files, so it could live on any static host for free. I serve it
from my own Hetzner server because everything else I run is there: nginx in a Docker
container behind Traefik, deployed through Dokploy, Cloudflare in front for DNS, SSL and
caching. Deploying is an `rsync` and a `docker compose up`.

## Would I do it this way again?

For an app this size, yes, every time. A framework would have added a build pipeline,
a dependency tree to keep patched and a larger bundle, and given me nothing the app needs.
The constraint that paid off most was "no backend": it removed accounts, privacy policies
beyond one page, and an entire category of things that can break.

If you pray the rosary, try it at [krunica.app](https://krunica.app). If you want something
small, fast and offline built the same way, [get in touch](/contact).
