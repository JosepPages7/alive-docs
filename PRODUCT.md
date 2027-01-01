# Product

<!-- impeccable:product-schema 1 -->

Scope: the public landing page of ALive Analysis (repository root `index.html`
and `es/index.html`, built from `site/`). The help pages under `/analysis/`,
`/ai/`, `/code/` and `/help/` are documentation, not this surface.

## Platform

web

## Users

- **Primary: the Business Central finance or operations user** who wants a
  pivot, a chart or a KPI on today's postings and now waits for an Excel
  export or a refresh. The hero speaks to them.
- **The BC administrator or partner** who installs the extension, designs
  workspaces and grants them to permission sets, and does not want a second
  platform, gateway or permission model to maintain.
- **The IT or security lead** who has to answer "where does our data go?".

## Product Purpose

ALive Analysis (ALive Workspaces) is a Business Central extension: pivots,
charts, KPIs, slicers and spreadsheets on a page inside Business Central,
with 55 ready templates, reading live BC data with each user's own BC
permissions. The page succeeds when a BC user or admin understands that,
trusts it, and goes to the documentation or (once it exists) the AppSource
offer.

Pain: "Your figures live in Business Central, but your analysis lives in
yesterday's Excel export."

## Positioning

"Analysis of your Business Central data, inside Business Central: nothing to
install outside it, nothing copied out of it, and no second security model."
Short form: "Your BC data, analysed where it lives." Source and backing of
every claim: `Docs/positioning.md` in the BC-ALive repository. Competitors
are never named, only categories (an external BI platform, an Excel
reporting add-in).

## Operating Context

Readers evaluate a Business Central add-on: they know BC's own pages, the
CRONUS demo company, AppSource and permission sets. They compare it with
exporting to Excel, an external BI platform or an Excel reporting add-in.

## Capabilities and Constraints

- Plans: Free (template workspaces, every user), Pro (custom workspaces,
  extension tables, reports, financial reports, scripts, multi-company),
  Pro + AI (the separate ALive AI app). Business Central online only.
- ALive AI is a separate, optional app that sends metadata only, never a
  record value (one exception, off by default: the pictures of a sample a
  user attaches, when an administrator allows them); "nothing leaves" claims are about ALive Analysis alone.
- ALive Code (a full-trust developer tool that can write data) stays off
  this page.
- No analytics, no cookies, no published email address.
- English at the root, Spanish under `/es/`, both built from
  `site/template.html` + `site/i18n/<lang>.json` by `node site/build.mjs`;
  more languages later, so every visible text is a translation key.
  Templates ship in English and Spanish only: never say "all languages".
- Every claim must be backed by `Docs/positioning.md`; a claim nothing backs
  is removed, not softened.

## Brand Commitments

- Product names: ALive Analysis, ALive Workspaces, ALive AI; plan names
  Free, Pro, Pro + AI stay untranslated.
- Terms follow the BC-ALive `GLOSSARY.md`; Spanish follows
  `Docs/translations-glossary.md`.

## Evidence on Hand

- Real screenshots and muted clips captured on a Business Central Docker
  container (CRONUS demo company, English): `assets/landing/*.webp`,
  `assets/landing/video/`. Capture rules: `site/SHOTS.md`.
- 55 templates, whose figures an automated test reconciles with the BC
  ledgers.
- **Absent, never fabricate:** customers, logos, testimonials, case studies,
  benchmarks, ratings, press, an AppSource listing (the badge says "Coming
  soon"). Prices ($0 / $9 / $14 per user per month, USD) are indicative and
  the plan IDs are placeholders.

## Product Principles

1. Inside Business Central, the BC the reader already knows, beats flash.
2. Show the real product: real captures, no mock UI standing in for it.
3. Never claim what nothing backs. The limits stay recorded in
   `Docs/positioning.md`; the page does not recommend another tool (owner,
   2026-12-17).
4. Security claims are precise about scope (ALive Analysis vs ALive AI).
5. One page, every language: no text outside the translation files.
