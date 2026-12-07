<div align="center">

<img src="./src/assets/og-cover.png" alt="EUDI Trust & Conformance Atlas — the open, always-current map of the EUDI Wallet rulebook" width="880">

# EUDI Trust & Conformance Atlas

**The open, always-current map of the EUDI Wallet rulebook.**

Law, implementing acts, the Architecture and Reference Framework, standards, protocols and conformance evidence — cross-linked, status-tracked and searchable in one static site.

[**Open the Atlas**](https://atlas.credimi.io) · [**Browse the reference**](https://atlas.credimi.io/reference) · [**Evidence claims**](https://atlas.credimi.io/tests) · [**Subscribe to the feed**](https://atlas.credimi.io/feed.xml)

[![GitHub stars](https://img.shields.io/github/stars/ForkbombEu/eudi-conformance-atlas?style=flat&label=%E2%98%85%20stars)](https://github.com/ForkbombEu/eudi-conformance-atlas/stargazers)
[![Website](https://img.shields.io/website?url=https%3A%2F%2Fatlas.credimi.io&label=atlas.credimi.io)](https://atlas.credimi.io)
[![Built with Eleventy](https://img.shields.io/badge/built%20with-Eleventy-000000?logo=11ty&logoColor=white)](https://www.11ty.dev)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![GitHub last commit](https://img.shields.io/github/last-commit/ForkbombEu/eudi-conformance-atlas/main?label=updated)](https://github.com/ForkbombEu/eudi-conformance-atlas/commits/main)

</div>

---

## Why

The European Digital Identity Wallet (EUDI Wallet, eIDAS 2) is being built from a stack of documents that nobody has ever mapped end to end: regulations, implementing acts, the ARF, ETSI, OpenID4VC and IETF specifications, ISO/IEC 18013 mdoc, plus a live conformance evidence programme.
Tracking them by hand means reading PDFs, diffing EUR-Lex pages and hoping nothing slipped. The Atlas does the tracking for you:

- **Every document has an adoption status** — in force, adopted, published, final, draft, in development, proposal, superseded — with a status date, a note where relevant, and the versions pinned by the FCAF draft suite, the ARF essential-standards list and HAIP 1.0.
- **Every evidence claim links its provenance** — 291 official references grouped by source family (EU legal act, EUDI ARF, ETSI ESI, OpenID4VC, IETF, ISO, WE BUILD WP4), one row per reference with document ID, clause and purpose.
- **Everything is cross-linked** — documents to glossary topics, claims to tests, tests to documents, so "what does Article 4 require of the wallet?" is one click, not an afternoon.
- **Nothing is hidden in a database** — it is a static Eleventy site over plain YAML; no API, no lock-in, no account.

## What's inside

|          |                                                     |
| -------: | --------------------------------------------------- |
| **200+** | documents mapped across the whole rulebook stack    |
| **~300** | official references, grouped by 7 source families   |
|  **~50** | evidence claims across 10 conformance profiles      |
|  **~70** | glossary terms covering 200+ documents              |
|    **0** | databases, build-time APIs or JavaScript frameworks |

Covers eIDAS Regulation (EU) 2024/1183, Implementing Regulations (EU) 2024/2977, 2024/2980, 2024/2981, 2024/2982, the EUDI ARF, ETSI TS 119 472, OpenID4VCI, OpenID4VP, SD-JWT VC, ISO/IEC 18013-5/-7 mdoc, the WE BUILD WP4 pilot work, the thirteen approved EWC EUDI Wallet RFCs and the IETF Agent-to-Wallet Protocol draft.

The [latest briefing](https://atlas.credimi.io/news/erratum-pid-metadata-registration-certificates/) covers two interim Commission errata of 4 December for ETSI TS 119 472 ([#693](https://github.com/eu-digital-identity-wallet/eudi-doc-standards-and-technical-specifications/issues/693) and [#694](https://github.com/eu-digital-identity-wallet/eudi-doc-standards-and-technical-specifications/issues/694)): `vct#integrity` and Type Metadata are not applied to SD-JWT VC PIDs, and registration certificates are carried as a JWT or CWT without extra encoding. Both are interim guidance, not ETSI corrections; the 472-2 erratum names V1.2.1 while V1.3.1 is the latest published edition. Published ETSI editions and assessment-version pins are unchanged.

## Highlights

- **Regulatory radar** — every document as a dot placed by stack layer and status, plus a momentum chart of status changes per half-year and a dated timeline.
- **Search-first reference** — filter all 200+ documents by stack layer, status, type, ARF essential, or free text with shareable URL state (`?q=`, `?stack=`, `?role=`).
- **FCAF catalogue** — about 700 wallet-solution test cases grouped by role and section, each with its normative references and a link to the upstream test definition.
- **Evidence registry** — each claim page shows actor under test, domain, status and its full reference list, normalized and counted per family.
- **Machine-readable data** — download the document map as YAML, subscribe to the Atom feed of rulebook updates, or read `llms.txt`.
- **SEO done properly** — canonical URLs, Open Graph and Twitter cards with a generated cover, JSON-LD (WebSite, Organization, WebPage, BreadcrumbList), sitemap and robots.txt on every page.

## HOW to run

Tasks are defined in `mise.toml`; `mise tasks` lists them.

```sh
mise install       # Node
mise run install   # npm ci
mise run test      # validate data, evidence and design assets
mise run fmt       # Prettier; files it must skip are listed in .prettierignore
mise run lint      # formatting check + DESIGN.md lint
mise run build     # writes _site/
mise run dev       # http://localhost:8080 with live reload
```

## Technical specs

The site is built with Eleventy and Nunjucks. Its canonical data selection is manifest-driven through `data/source-of-truth/current.json`; document and evidence data remain under `data/` and `content/`.

- `data/eudi-documents-map.yaml`: documents with `status`, quoted `status_date`, optional `status_note`, `pinned_versions` and `arf_essential_for`. The top-level `changelog` lists the documents added and updated in each review.
- `src/_data/docTypes.js`: the single list of document types, stack layers and statuses. It is used by templates, filters, the map tree and `scripts/validate-data.mjs`.
- `src/_data/site.js`: the site origin (default `https://atlas.credimi.io`, overridable via `SITE_URL`) used for canonical URLs, structured data, the sitemap and robots.txt.
- `src/sitemap.xml.njk`, `src/robots.txt.njk`, `src/llms.txt.njk`: SEO surfaces generated at build time. Every page carries canonical/Open Graph/Twitter meta, JSON-LD (WebSite, Organization, WebPage, BreadcrumbList) and a breadcrumb, and cross-links to related documents, glossary topics and reading routes.
- `src/feed.xml.njk`: an Atom news feed at `/feed.xml` generated from `changelog`. Each briefing has a journalistic `title`, a factual `summary` and `story` sections explaining why developments matter, with curated document links and practical takeaways. The Atlas cover appears as the feed logo, entry image enclosure and visible article image. Invitations to subscribe, consult the Atlas and join Credimi follow the story; the Credimi invitation is labelled "From the maintainers". All links and images use absolute URLs for Gmail and external readers, respecting `SITE_URL` and `PATH_PREFIX`. Existing `tag:` entry IDs stay stable.
- `src/news-page.njk` renders each briefing at `/news/<slug>/`; `src/news.njk` lists the archive. The homepage features the latest briefing and three previous headlines. Feed entries link to their rendered article as the original; both formats use `src/_includes/components/news-body.njk`. Each changelog entry needs a unique, permanent `slug`, so headline edits do not change shared URLs.
- `REFRESH_PROMPT.md`: research and publication instructions for a web-enabled coding agent. Merging a reviewed news PR publishes the article, homepage, archive and RSS through the existing deployment.
- `.bernstein/workflows/atlas-news-refresh.yaml`: [Bernstein](https://bernstein.run) runs a bounded Claude review in a read-only Actions job using `ANTHROPIC_API_KEY`. Reviews run Monday and Thursday at 06:00 UTC. If the review changes the document map and passes feed and build checks, a separate job opens a draft PR unless a news review is already open. Manual runs validate without opening a PR unless **publish** is selected. A review without material changes leaves the homepage, archive and Atom feed unchanged.
- The [public editorial guidelines](directives/ATLAS.md#public-editorial-guidelines) govern Atlas news, its excerpts, and related public copy. Source coverage notes are used only during the run, not committed, uploaded, or linked from the briefing.

## Quick GUI guide

### Home

The regulatory radar is followed by **The wallet briefing**: an illustrated lead story with a reading link, alongside three previous headlines. **All news** opens the archive; **Subscribe via RSS** opens the feed. The rest of the homepage includes the rulebook stack, status changes and role-based reading routes.

### News

Browse `/news/` like a newspaper front page: a dated, illustrated **Latest briefing** with a **Read more** link, followed by two “Also in focus” stories and the older text-only archive. Each story shows its topic, byline and date. Section rules separate stories; serif headlines stand apart from the sans-serif summaries. RSS readers’ **original article** links open the same story pages.

### Map

Browse the EUDI ecosystem map by task and use role filters where available. Leaves show each document's status.

### Reference and FCAF

Use **Reference** to filter all documents by stack layer, status, type, new or updated in this edition, and ARF essential, or by free text (`?q=`, `?stack=` and `?role=` preselect filters). Use **FCAF** to inspect the EUDI Wallet functional conformance catalogue — about 700 wallet-solution test cases for the attestation-provider and relying-party roles, grouped by section with their normative references — and the Credimi evidence claims; each evidence claim page lists every official reference grouped by source family (EU legal act, EUDI ARF, ETSI ESI, OpenID4VC, IETF, ISO, WE BUILD WP4) with per-family counts and one row per reference (document ID, clause, purpose). `src/_data/evidence.js` normalizes those rows and fails the build on an unknown family, and `scripts/validate-source-of-truth-evidence.mjs` checks that no reference is dropped.

### Glossary

Read the rulebook by topic. Each of the 69 terms counts how many documents mention it, split by stack layer, and links to every related document. Terms and definitions live in `data/eudi-glossary.yaml`; the term-to-document counts are computed at build time by `src/_data/glossary.js` and checked by `scripts/validate-glossary.mjs`.

### Radar

Shows the radar, a momentum chart of status changes per half-year, what the latest review added and updated, drafts and proposals in the pipeline, latest versions against pinned versions, and a dated timeline.

### Data

Use **Data** for source-data access. The Atlas deliberately has no API documentation or OpenAPI endpoint.

## Contributing

Found a stale status, a missing document or a broken link? Open an issue or a pull request — the best fixes are edits to `data/eudi-documents-map.yaml` and the glossary. Every document, status change and evidence claim is validated at build time by `npm test`, so wrong data fails loudly.

The Atlas is part of the [Credimi](https://credimi.io) Extras family, maintained by [Forkbomb BV](https://github.com/ForkbombEu); promotional blocks for the Credimi platform are labelled "From the maintainers". It is Apache-2.0 licensed — see [LICENSE](LICENSE).

---

<div align="center">

If the Atlas saves you a PDF dive, a [star](https://github.com/ForkbombEu/eudi-conformance-atlas/stargazers) helps the next person find it.

</div>
