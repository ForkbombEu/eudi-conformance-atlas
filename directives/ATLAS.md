# ATLAS.md

This file defines how work is done in this repository.

It is the canonical source of truth for agents, assistants, humans, automation, and future maintainers.

If another instruction conflicts with this file:

→ STOP  
→ surface the conflict

---

## Enforcement Model

All rules in this document are mandatory unless explicitly stated otherwise.

If a rule is violated:

→ the task is considered incomplete  
→ the agent MUST correct it before finishing

Agents MUST NOT:

- ignore rules because they were not explicitly mentioned in the prompt
- assume rules are optional

---

## Prime Directive

Do not behave like a generic coding agent.

This repository expects opinionated, deterministic, reproducible engineering.

Prefer:

- clarity over cleverness
- explicitness over magic
- small steps over huge rewrites
- working code over speculative architecture
- tests over promises
- boring, maintainable solutions over fashionable abstractions

---

## Agent Boot Sequence

Before modifying anything:

1. Read `ATLAS.md`
2. Inspect repository structure
3. Do NOT infer or adopt undocumented conventions
4. If a convention is observed but not defined in ATLAS.md:
   → record it in `HITL.md`
5. Proceed using ONLY known rules from ATLAS.md
6. Make the smallest safe change
7. Validate the change

Skipping any step is a failure.

---

## Default Expectations

Unless explicitly forbidden, every task MUST:

- produce a complete, runnable project
- include tests for core behavior
- declare required tools and project tasks in `mise.toml`, pinning Go for Go projects
- initialize git when creating projects
- create at least one valid commit
- leave the repository in a clean state

These requirements apply even if not mentioned in the prompt.

---

## Git Behavior

Agents MUST NOT push.

```sh
git push
```

is forbidden unless explicitly requested.

Before every commit, agents MUST run formatting and linting.

Required pre-commit validation:

```sh
mise run lint
```

Formatting MUST also be run through the repository-defined formatter before committing.

If the repository has no formatting task or formatter defined:

→ STOP

→ append the missing formatting rule to `HITL.md`

→ do NOT commit

If formatting or linting fails:

→ STOP

→ fix the issue

→ rerun formatting and linting

→ do NOT commit until both pass

A commit made without successful formatting and linting:

→ FAILURE

---

## Secrets And Ignore Files

Agents MUST NEVER commit secrets or sensitive data.

Sensitive data includes, but is not limited to:

- `.env`
- `.env.*`
- API keys
- access tokens
- private keys
- certificates
- credentials
- database dumps
- production configuration
- local machine paths containing secrets

Every new project MUST include a secure-by-default `.gitignore` before the first commit.

The `.gitignore` MUST ignore:

- environment files
- secret files
- private keys and certificates
- dependency directories
- build outputs
- logs
- caches
- editor and operating-system files
- local database files
- generated coverage artifacts

Before every commit, agents MUST inspect staged files for secrets and sensitive data.

If a secret or sensitive file is found staged:

→ STOP

→ unstage it

→ add or fix `.gitignore`

→ report the issue

→ do NOT commit until corrected

---

### Required Git State

A valid project MUST have:

- `.git` initialized
- files staged
- at least one commit

If missing:

→ FAILURE

---

### Commit Requirement

All commits MUST follow:

- Conventional Commits
- include `reason` and `prompt`

A repository without commits when expected:

→ FAILURE

---

## Commit Style

### Format

```text
<type>(<scope>): <subject>

reason:
<why>

prompt:
<short intent>
```

---

### Rules

- subject MUST be imperative, concise, lowercase
- MUST include `reason` and `prompt`
- MUST NOT describe the diff
- MUST explain intent

---

### Constraints

- reason: max 3 lines
- prompt: max 2 lines

---

### Failure Conditions

A commit is invalid if:

- missing `reason` or `prompt`
- describes only changes
- lacks intent

---

## Mandatory Project Skeleton (Go)

Every Go project MUST include:

```text
go.mod
mise.toml
main.go
main_test.go
```

Absence of any:

→ FAILURE

---

## Go Toolchain

`mise.toml` MUST pin the Go version under `[tools]`.

```toml
[tools]
go = "1.26.2"
```

---

## mise Tasks

Define project commands in `mise.toml` under `[tasks]`, including `fmt`, `lint`, `test`, and `build`.
Run them with `mise run <task>`; list them with `mise tasks`. Do not introduce a separate task runner or task file.

---

## Design Source



If `DESIGN.md` is present:

→ it is the source of truth for design

→ agents MUST follow it

→ `mise.toml` MUST include `node = "latest"`

→ agents MUST validate it through `mise run lint`

→ `mise run lint` MUST include `lint:design`

→ `lint:design` MUST run `npx --yes @google/design.md lint DESIGN.md`


---

## Testing Requirement

All executable code MUST have tests.

A task is incomplete if:

- no tests exist
- tests do not cover core behavior

---

## Repository Cleanliness

Forbidden:

- binaries in repo root
- logs
- temp folders
- test artifacts

Before completion:

```sh
git status --short
```

must be clean or explained.

---

## Engineering Style

Prefer:

- standard library
- small interfaces
- explicit errors
- deterministic behavior

Avoid:

- unnecessary dependencies
- magic
- over-engineering

---

## Planning Policy

Large tasks MUST be broken down.

Agents MUST:

- stop on oversized tasks
- propose phases
- agree before changing direction

---

## CLI Identity / ASCII Art

CLI tools MUST include ASCII art header.

Missing ASCII art:

→ FAILURE

---

## Web Identity / Console Signature

Web apps MUST include styled console signature.

Missing console identity:

→ FAILURE

## Required Developer Tools

If a repository requires a command to operate, that command MUST be declared in `mise.toml`.

A tool is required if it is used by:

- mise tasks
- tests
- build commands
- lint commands
- release commands
- validation instructions

Missing required tools in `mise.toml`:

→ FAILURE

---

## README.md updates 

After each development task and before each commit, the README.md should be updated. If the README.md is obsolete or empty, re-write it from scratch. README.md should contain the sections: 
- Intro: explains what the app does. It will a one-liner and a short description first of the main problems the app try to solve (but only if those are known and clear) and then the main functionalities. 
- Technical specs: list the programming languages and frameworks used and describe the main software components and libraries used in the project, but only include specific, noteworthy and non-obvious libraries, e.g. Credo.TS. Do not include any commonly used or basic libraries. 
- HOW to run: basic info about how build and run the app locally
- Quick GUI guide (if applicable): Organize this in subchapters. Describe what the GUI offers, what can be see on the homepage, how to perform actions that are related to the main functionalities of the app
- CLI Examples (if applicable): a Table listing all the CLI functions, with one example per functionalities
- API Examples (if applicable): a Table listing all the API functions, with one curl example per API

## Public editorial guidelines

Atlas news is written for external readers who have not followed the maintainers' work. This rule applies to articles, homepage and archive summaries, Atom entries, illustrations and captions, document status notes, and the public README. It applies to human and automated contributions.

- **Include** verified, publicly attributable developments and their consequences. Explain what changed, who is affected, and what readers should check next. Link to the public primary source. Explain unfamiliar terms when readers need them.
- **Do not publish** material that depends on maintainer context: review progress, search coverage, fetch failures, internal checklists or handoffs, or pointers to those records. Keep these in the operational review, not even as a disclaimer in public copy.
- **Do not publish** confidential or nonpublic material, private correspondence, personal details unrelated to the story, or claims that cannot be supported by public evidence. Do not turn speculation, vendor promotion, or catalogue counts into news.
- **Keep uncertainty that affects readers.** Distinguish an open proposal, a working draft, interim guidance, an adopted requirement, and a published standard. “No ETSI correction has been published” informs readers; “we could not finish checking ETSI” describes the review process and stays internal.

Before approving a news PR, a maintainer MUST apply this rule to every public surface in the change. For each statement, ask: would it still be useful, intelligible, and supportable if the reader knew nothing about how this review was done? If not, leave it out or rewrite it using public evidence.

## RSS / Atom feed (changelog)

The site ships an Atom news feed at `/feed.xml`, generated at build time from the top-level `changelog` in `data/eudi-documents-map.yaml`. One news briefing per release, newest first.

Every public data refresh with material news MUST update the changelog. An operational review without material findings MUST NOT create a news entry.

- prepend a NEW `changelog` entry for material findings; published entries may receive editorial corrections requested by the maintainer, without changing their IDs, dates or historical facts;
- `date` MUST be the review date as a quoted `"YYYY-MM-DD"` string;
- `title` MUST be a specific journalistic headline about the development, not "Rulebook update", a date or a count of standards;
- `topic` MUST name the main subject of the briefing in a short reader-facing phrase, not the review process or the title repeated;
- Set `ai_generated: true` for AI-generated briefings so public listings, articles and Atom disclose their origin. The maintainer-approved personal byline for human briefings is separate from attribution of external sources in story copy;
- `slug` MUST be unique, lowercase and hyphen-separated. It determines the permanent `/news/<slug>/` URL and MUST NOT change after publication, even when a headline is corrected. The homepage features the latest story and three previous headlines; `/news/` lists the full archive;
- `image` MUST point to an existing local topic illustration under `/assets/news/`. Use a text-free editorial illustration, with the headline and caption kept as page text. Illustrate only the lead on the homepage and in `/news/`; keep older briefings text-only. Clearly separate these sections; keep previews short without truncating the full article or feed;
- `summary` MUST be a short, factual news lead explaining why the development matters to implementers, not a catalogue inventory;
- `story` MUST contain sections with `title`, `text` and `documents` (existing document IDs). Explain what changed, why it matters, practical questions or checks, and what remains a proposal or draft. Attribute proposals and distinguish them from adopted requirements. No sensationalism or unsupported benefit claims;
- editorial attribution MUST use verified roles or organisations rather than personal names. Never imply that an individual participant speaks for an entire working group. A story section MAY include an absolute HTTPS `source` link to the original public discussion; preserve that provenance in both article and feed;
- lead with the story, not document counts. Use the existing Atlas cover as the feed logo, entry image enclosure and visible HTML image, with absolute URLs and descriptive alt text;
- close with invitations to subscribe to the feed, consult the Atlas and join Credimi. Keep the Credimi invitation separate and labelled "From the maintainers"; never present testing evidence as certification;
- `added` lists the IDs of new documents; `updated` lists the IDs of changed documents;
- every ID in `added`/`updated` MUST exist in `flat_documents` (the data validator enforces this).

YAML gotcha: `summary`, `name` and `status_note` values are plain scalars, so they MUST NOT contain `: ` (colon followed by a space) — use an em dash or parentheses instead. `scripts/validate-data.mjs` fails the build on malformed YAML.

The feed links are derived automatically: each entry's alternate/original link MUST point to its rendered `/news/<slug>/` article, not the homepage or Radar. The feed's alternate link points to `/news/`. Article and feed bodies MUST use the shared `news-body.njk` macro so their reporting and calls to action stay in sync. Document references link to Atlas `/documents/<id>/` pages, and the briefing footer links to Radar, the feed and Credimi. All feed and embedded HTML links MUST be absolute so external readers can open them without a base URL. Derive Atlas links from `site.url` and the `url` filter, preserving `SITE_URL` and `PATH_PREFIX`; do NOT hardcode a site origin in templates. Keep existing `tag:` entry IDs stable.
  