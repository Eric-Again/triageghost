import React, { useEffect, useState } from "react";
import ForgeReconciler, { Text, Box } from "@forge/react";
import { invoke, view } from "@forge/bridge";

// NOTE (2026-11-28): the first version of this file imported
// `useProductContext` and `Section` from "@forge/react" — but the
// installed @forge/react 1.1.0 exports NEITHER (no JS export, no
// type, nothing in its changelog; UI Kit 2 replaced Section with
// Box). Both imports were `undefined`, so the component threw on
// first render, nothing ever mounted, `invoke` never fired, and
// the panel stayed blank with zero function invocations in the
// console logs. The fix: get the product context from the bridge
// — `view.getContext()` is a documented @forge/bridge API and
// exists in the installed 7.4.0 — and use Box as the container.
const App = () => {
  const [triage, setTriage] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    view
      .getContext()
      .then((context) => invoke("getTriage", { context }))
      .then(setTriage)
      .catch((e) => setError(String(e)));
  }, []);

  if (error) return <Text>Could not score this issue: {error}</Text>;
  if (!triage) return <Text>Scoring triage…</Text>;

  return (
    <>
      <Box>
        <Text>👻 TriageGhost — {triage.score} / 100 — {triage.verdict}</Text>
        <Text>Issue {triage.issueKey} · {triage.commentCount} comment(s)</Text>
        {triage.knownIssue ? <Text>Known-issue overlap: score capped at 50. Check for a duplicate first.</Text> : null}
      </Box>
      <Box>
        <Text>Found ({triage.checks.length})</Text>
        {triage.checks.length === 0 ? (
          <Text>No triage signals yet.</Text>
        ) : (
          triage.checks.map((c, i) => (
            <Text key={c.name}>
              {i + 1}. {c.name} (+{c.points}) — {c.test}
            </Text>
          ))
        )}
      </Box>
      <Box>
        <Text>Missing ({triage.missing.length}) — do these first</Text>
        {triage.missing.map((c, i) => (
          <Text key={c.name}>
            {i + 1}. {c.name} (+{c.points}) — {c.test}
          </Text>
        ))}
      </Box>
      <Box>
        <Text>How it works: every point names its pattern and its next test. No data leaves Jira.</Text>
      </Box>
    </>
  );
};

ForgeReconciler.render(<React.StrictMode><App /></React.StrictMode>);
