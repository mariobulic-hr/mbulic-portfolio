---
title: Dijada
subtitle: Direct client work
engagement: direct
role: Web Developer and Hosting
timeStart: '2026-08-01T12:00:00.000Z'
timeEnd: '2026-08-20T12:00:00.000Z'
projectURL: 'https://dijada.hr'
technologies:
  - HTML
  - CSS
  - nginx
  - Docker
  - Dokploy
  - Cloudflare
updatedAt: '2026-12-09T17:00:00.000Z'
status: published
---

<!-- Review before publishing: confirm the practice is fine being named and described this way. -->

### A psychotherapy practice website that loads instantly and costs nothing to run

Dijada is a psychological counselling and psychotherapy practice in Split. They needed a
clear, calm website where a prospective client can read about the practice and get in touch,
without the maintenance burden of a CMS nobody at the practice would use.

**What I built**

- A static site: hand-written HTML and CSS, no framework, no database, no plugins to update.
- Served by nginx in a Docker container on my Hetzner server, deployed through Dokploy, fronted
  by Cloudflare for DNS, SSL and caching.
- Proper metadata, favicon set derived from their logo, and the DNS and hosting setup done end
  to end so the practice only had to approve the design.

**Why static**

For a site with a handful of pages that changes a few times a year, WordPress is overhead and
an attack surface. A static site is faster, cheaper and has nothing to patch. Changes go
through me, which is what the client wanted.
