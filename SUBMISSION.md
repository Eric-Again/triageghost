# SUBMISSION.md — Codegeist 2026, TriageGhost

Category: **Apps for Software Teams**
("Give dev teams the context to ship with confidence. Think
smarter code reviews, deployment awareness, issue triage that
actually understands what matters.")

## Devpost checklist
- [ ] Join Codegeist on Devpost (free Devpost account)
- [ ] Free Atlassian Cloud Developer site — get one at
      go.atlassian.com/cloud-dev, or `forge site provision`
      for a demo site with seeded Jira / Confluence data
- [ ] Forge app built, deployed, installed on your dev site
- [ ] Installation link for judges (production deploy +
      developer console → Distribution → Sharing, NOT
      "Sharing within organization")
- [ ] Text description: features + how it meets the Forge /
      Jira requirement
- [ ] Demo video: under 5 minutes, public YouTube, shows
      the panel working end-to-end in Jira
- [ ] Submit by Tue 22 Dec 2026, 12:00 PM PT (8:00 PM UTC,
      9:00 PM WAT). Judging 5 Jan–3 Feb 2027, winners ~15 Feb 2027.

## Bonus prizes — optional stretches, in order
1. Best app with Teamwork Graph integration ($1,500 x6) —
   needs graph scopes + org admin approval. Only attempt
   after the core panel works.
2. Best Agents / Rovo ($1,500 x6) — needs a rovo:agent
   module. Same rule: core first.
3. Best Marketplace published app ($1,500 x6) — needs a
   Marketplace listing / review ticket. Do not start this
   until the core is submitted as a draft.

## Demo script (under 5 minutes)
0:00 — "TriageGhost is a Jira panel that scores whether an
      issue is ready to hunt."
0:30 — Open a bare issue (title only). Panel shows 0 and
      "Needs triage first", with all 7 checks missing.
1:30 — Add repro steps, a scope line, and impact in one
      sentence. Re-open the panel: score jumps, checks fire.
3:00 — Show the ranked checklist, the missing list, and
      the known-issue cap (score capped at 50).
4:00 — Show the install link and that no data leaves Jira.

## The laptop gate — say it plainly
Forge needs the CLI: Node 22/24, `npm install -g @forge/cli`,
`forge login`, `forge deploy`, `forge install`. Eric is
phone-only, so this step needs a laptop — his own when it
returns, or the same friend who took Kiroween. The code in
this repo is complete and tested (6 unit tests passing);
do not present it as deployed until that session has run.
Forge CLI 16.0.0 was installed here to verify the toolchain;
`forge lint` stops at login, which is expected without
Eric's Atlassian account.
