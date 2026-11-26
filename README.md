# TriageGhost — Codegeist 2026 (Apps for Software Teams)

A Forge app for Jira. Open any issue, and the TriageGhost panel
scores its triage readiness (0–100) and gives a ranked checklist —
repro steps, scope line, severity in one sentence, owner,
duplicate check, chaining — plus the checks that are still missing,
with every point explained.

## Why this, why now
It transplants a real bug-bounty triage workflow (forgotten
surface, scope decision line, fresh-reader check, chaining)
into the tool teams already use to track work: Jira. A dev
team gets the context to ship with confidence, instead of
triaging from a bare title.

## How it works
- Module: `jira:issuePanel` (native UI Kit render), title TriageGhost.
- Resolver (`src/resolvers/index.js`): reads the issue via
  `@forge/api` (`/rest/api/3/issue/{key}`), scores it with the
  pure function in `src/scoring.js`. No external calls, no data
  leaves Jira.
- Frontend (`src/frontend/index.jsx`): shows score, verdict,
  found checks, and missing checks ("do these first").
- Known-issue overlap caps the score at 50 — if the issue
  itself says it is already known / already reported, check
  for a duplicate first.

## Files
- `manifest.yml` — modules, scopes (`read:jira-work`,
  `read:comment:jira`), runtime `nodejs24.x`. The app id is a
  placeholder: `forge create` assigns the real one.
- `src/scoring.js` — pure scoring, no Forge imports.
- `src/resolvers/index.js` — Forge resolver (fetch + score).
- `src/frontend/index.jsx` — panel UI.
- `src/index.js` — function entry point.
- `test/scoring.test.mjs` — 6 unit tests, all passing.
- `preview.html` — phone preview of the scoring logic only
  (not the Jira panel). Open it in a browser, paste an issue,
  tap Score.
- `SUBMISSION.md` — Devpost checklist, demo script, laptop
  deploy steps.

## Tests (verified 2026-11-26)
```
npm test   # node --test test/scoring.test.mjs
# 6 pass, 0 fail:
# perfect issue 100/100 "Ready to hunt", all 7 checks
# bare title-only issue 0, "Needs triage first"
# thin scope < 40, missing list names Reproduction steps
# known-issue overlap caps at 50
# "flow" does not fire "chain" (word-boundary matching)
# ADF extraction walks nested Atlassian Document Format
```

## Run it (needs a laptop / terminal)
Forge CLI 16.0.0 was installed and checked here
(Node 24.22.1, which meets the CLI's Node 22/24 requirement),
but `forge lint` / `forge deploy` need `forge login` with
your Atlassian account — that step is yours, on a laptop.
1. Install Node 22.x or 24.x, then `npm install -g @forge/cli`
2. `forge login` (Atlassian account + API token)
3. `forge create --template jira-issue-panel-ui-kit` — or copy
   these files into the created app, keeping the app id it assigns.
4. `npm install`, then `forge deploy`
5. `forge install --site <your-site>.atlassian.net --product jira`
   (or `forge site provision` for a demo site with seeded data)
6. Open a Jira issue → TriageGhost panel.
7. For judges: `forge deploy -e production`, then developer
   console → Distribution → Sharing → copy the installation
   link. Do NOT pick "Sharing within organization".

## Submission
See SUBMISSION.md. Deadline: Tue 22 Dec 2026, 12:00 PM PT
(8:00 PM UTC, 9:00 PM WAT).
