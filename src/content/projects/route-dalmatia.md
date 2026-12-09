---
title: Route Dalmatia
subtitle: Direct client work, ongoing
engagement: direct
role: WordPress Developer and Hosting
timeStart: '2023-02-01T12:00:00.000Z'
timeEnd: '2026-12-01T12:00:00.000Z'
projectURL: 'https://routedalmatia.com'
technologies:
  - WordPress
  - PHP
  - Docker
  - Hetzner
  - Cloudflare
  - Oxygen
updatedAt: '2026-12-09T17:00:00.000Z'
status: published
---

<!-- Review before publishing: confirm the client is fine being named, and add a sentence on
     what the move to Hetzner changed for them (speed, cost, uptime) if you have a number. -->

### A tour operator's site that has to keep selling while the law changes under it

Route Dalmatia runs day trips and private tours out of Split. Their WordPress site is the shop
window and the booking entry point, so it cannot be down and it cannot be slow in season.

**What I do for them**

- Took over an existing Oxygen-built WordPress site in 2023 and have maintained it since:
  plugin and core updates, content changes, and the occasional fix when a theme update breaks
  a page.
- In August 2026 moved the site from shared hosting to a Docker-based setup on a Hetzner server
  I run, with DNS and caching on Cloudflare. The cutover happened without the client changing
  anything on their side.
- In late 2026 Croatia introduced mandatory base-price display and published price lists for
  services. Rather than editing prices by hand across the site, I am building a small plugin
  that reads a versioned CSV the client uploads in the WordPress admin, shows the base price next
  to every price, and publishes the required price list automatically. The plugin lives in its
  own repository so other clients can use it too.

**Why it matters**

A tourism business does not want to think about hosting, updates or regulation. The goal of
this engagement is that they never have to.
