---
title: Krunica
subtitle: Own product
engagement: own
role: Designer and Developer
timeStart: '2026-12-01T12:00:00.000Z'
timeEnd: '2026-12-09T12:00:00.000Z'
projectURL: 'https://krunica.app'
technologies:
  - PWA
  - JavaScript
  - CSS
  - Service Worker
  - Docker
  - nginx
updatedAt: '2026-12-09T17:00:00.000Z'
status: published
---

<!-- Review before publishing. A story about building this (why no framework, why a PWA,
     what the liturgical calendar logic looks like) would pair well with it. -->

### A prayer-bead counter for the Croatian market, as an installable web app

Krunica is a tap-to-pray bead counter: tap anywhere to pull the next bead, read the prayer on
the left, see where you are in the decade. It covers eight traditions, from the Marian rosary
with mysteries chosen by weekday and liturgical season, to the Divine Mercy chaplet, the
Franciscan crown, the Orthodox prayer rope and a free-count mode.

**What makes it interesting technically**

- It is a static Progressive Web App: no framework, no build step, no backend. The beads are
  pure CSS. It installs on Android and iPhone from the browser and works fully offline.
- Mystery selection follows the Croatian custom (the mystery is inserted after "Isus" in the
  Hail Mary) and the liturgical calendar (Advent and Lent Sundays change the set).
- Bead materials, vibration, click sound, wake lock, text size, swipe or tap: every setting is
  stored per variant on the device. Nothing leaves the phone.
- Served by nginx in Docker behind Traefik on my own server, with Cloudflare in front. The
  same folder can be wrapped with Capacitor or a Trusted Web Activity for the app stores
  without code changes.

**Why I built it**

Partly for the people around me who pray the rosary and found the existing apps cluttered or
English-only, partly to prove that a small, fast, offline-first app does not need a framework
or a backend at all.
