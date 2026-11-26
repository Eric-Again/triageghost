// Pure scoring logic for TriageGhost — no Forge imports,
// so it can be unit-tested with plain node.
const PATTERNS = [
  { name: "Reproduction steps", points: 20, test: "Add exact steps to reproduce, with expected vs actual.", words: ["repro", "reproduce", "steps to reproduce"] },
  { name: "Scope stated", points: 18, test: "Write the scope decision line: host, scope rule quoted, IN or OUT.", words: ["scope", "in scope", "out of scope"] },
  { name: "Severity + impact in one sentence", points: 15, test: "State impact in one sentence, with the two accounts / environments named.", words: ["impact", "severity", "critical", "high"] },
  { name: "Owner + next step", points: 12, test: "Name an owner and one concrete next test, not just a label.", words: ["owner", "assignee", "next step"] },
  { name: "Duplicate check done", points: 12, test: "Search the board for the error string / function names before filing.", words: ["duplicate", "dupe", "board"] },
  { name: "Chaining noted", points: 13, test: "A low bug is a link: write what it lets you reach next.", words: ["chain", "chaining", "self-xss"] },
  { name: "Discussion present", points: 10, test: "Comments show the issue was discussed, not just filed.", words: [] },
];

export function extractText(node) {
  if (!node) return "";
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(extractText).join(" ");
  if (typeof node === "object") {
    if (typeof node.text === "string") return node.text;
    if (Array.isArray(node.content)) return node.content.map(extractText).join(" ");
  }
  return "";
}

export function scoreIssue({ summary = "", description = "", commentCount = 0 } = {}) {
  const text = (summary + " " + (typeof description === "string" ? description : extractText(description))).toLowerCase();
  const has = (...words) => words.some((w) => {
    const esc = w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp("\\b" + esc + "\\b").test(text);
  });
  const fired = [];
  const missing = [];
  for (const p of PATTERNS) {
    const ok = p.words.length === 0 ? commentCount > 0 : has(...p.words);
    if (ok) fired.push({ name: p.name, points: p.points, test: p.test });
    else missing.push({ name: p.name, points: p.points, test: p.test });
  }
  let score = fired.reduce((s, c) => s + c.points, 0);
  const knownIssue = has("known issue", "known-issue", "already reported");
  if (knownIssue) score = Math.min(score, 50);
  if (score > 100) score = 100;
  if (score < 0) score = 0;
  const verdict = score >= 70 ? "Ready to hunt" : score >= 40 ? "Worth a look" : "Needs triage first";
  fired.sort((a, b) => b.points - a.points);
  missing.sort((a, b) => b.points - a.points);
  return { score, verdict, knownIssue, checks: fired, missing };
}
