// Unit tests for the pure scoring function.
// Run with: node --test test/scoring.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { scoreIssue, extractText } from "../src/scoring.js";

test("perfect issue scores 100, Ready to hunt, all 7 checks", () => {
  const r = scoreIssue({
    summary: "Login open redirect chains to account takeover",
    description: "Repro steps: 1. go to login. Scope: *.example.com in scope. Impact: any account, severity high. Owner: Eric, next step test the chain. Duplicate check done on the board.",
    commentCount: 2,
  });
  assert.equal(r.score, 100);
  assert.equal(r.verdict, "Ready to hunt");
  assert.equal(r.checks.length, 7);
  assert.equal(r.missing.length, 0);
});

test("bare title-only issue scores 0, Needs triage first", () => {
  const r = scoreIssue({ summary: "Login broken", description: "", commentCount: 0 });
  assert.equal(r.score, 0);
  assert.equal(r.verdict, "Needs triage first");
  assert.equal(r.checks.length, 0);
  assert.equal(r.missing.length, 7);
});

test("thin scope scores low and lists what is missing", () => {
  const r = scoreIssue({ summary: "Forgotten staging page", description: "Old staging site, scope in scope.", commentCount: 0 });
  assert.ok(r.score < 40);
  assert.equal(r.verdict, "Needs triage first");
  assert.ok(r.missing.some((m) => m.name === "Reproduction steps"));
});

test("known-issue overlap caps the score at 50", () => {
  const r = scoreIssue({
    summary: "Login open redirect chains to account takeover",
    description: "Repro steps. Scope in scope. Impact high. Owner Eric, next step test. Duplicate check on the board. Known issue, already reported.",
    commentCount: 2,
  });
  assert.equal(r.score, 50);
  assert.equal(r.knownIssue, true);
});

test("word-boundary matching: 'flow' must not fire 'chain' or 'low'", () => {
  const r = scoreIssue({ summary: "Workflow flow is slow", description: "The user flow takes too long.", commentCount: 0 });
  assert.ok(!r.checks.some((c) => c.name === "Chaining noted"));
});

test("extractText walks nested Atlassian Document Format", () => {
  const adf = { type: "doc", content: [{ type: "paragraph", content: [{ type: "text", text: "Repro steps here" }] }] };
  assert.equal(extractText(adf), "Repro steps here");
  const r = scoreIssue({ summary: "Bug", description: adf, commentCount: 0 });
  assert.ok(r.checks.some((c) => c.name === "Reproduction steps"));
});
