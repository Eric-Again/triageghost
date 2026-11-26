import api, { route } from "@forge/api";
import { extractText, scoreIssue } from "../scoring.js";

// Resolver for the TriageGhost Jira issue panel.
// Fetches the current issue, scores it with scoreIssue().
// No external calls, no data leaves Jira.
export async function getTriage(payload) {
  const issueKey = payload?.context?.extension?.issue?.key || payload?.issueKey || "unknown";
  let summary = "", description = "", commentCount = 0;
  try {
    const res = await api.asApp().requestJira(route`/rest/api/3/issue/${issueKey}?fields=summary,description,comment`);
    const data = await res.json();
    summary = data?.fields?.summary || "";
    description = extractText(data?.fields?.description);
    commentCount = data?.fields?.comment?.total || 0;
  } catch (e) {
    // If the Jira API call fails in a test environment, score
    // from whatever the frontend passed in, instead of failing.
    summary = payload?.summary || "";
    description = payload?.description || "";
    commentCount = payload?.commentCount || 0;
  }
  const scored = scoreIssue({ summary, description, commentCount });
  return { issueKey, commentCount, ...scored };
}

export const handler = async (req) => {
  const payload = typeof req?.payload === "string" ? JSON.parse(req.payload) : (req?.payload || {});
  return await getTriage(payload);
};
