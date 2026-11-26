import React, { useEffect, useState } from "react";
import ForgeReconciler, { Text, Section, useProductContext } from "@forge/react";
import { invoke } from "@forge/bridge";

const App = () => {
  const context = useProductContext();
  const [triage, setTriage] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    invoke("getTriage", { context }).then(setTriage).catch((e) => setError(String(e)));
  }, [context]);

  if (error) return <Text>Could not score this issue: {error}</Text>;
  if (!triage) return <Text>Scoring triage…</Text>;

  return (
    <>
      <Section>
        <Text>👻 TriageGhost — {triage.score} / 100 — {triage.verdict}</Text>
        <Text>Issue {triage.issueKey} · {triage.commentCount} comment(s)</Text>
        {triage.knownIssue ? <Text>Known-issue overlap: score capped at 50. Check for a duplicate first.</Text> : null}
      </Section>
      <Section>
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
      </Section>
      <Section>
        <Text>Missing ({triage.missing.length}) — do these first</Text>
        {triage.missing.map((c, i) => (
          <Text key={c.name}>
            {i + 1}. {c.name} (+{c.points}) — {c.test}
          </Text>
        ))}
      </Section>
      <Section>
        <Text>How it works: every point names its pattern and its next test. No data leaves Jira.</Text>
      </Section>
    </>
  );
};

ForgeReconciler.render(<React.StrictMode><App /></React.StrictMode>);
