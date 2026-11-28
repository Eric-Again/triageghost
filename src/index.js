import ResolverImport from "@forge/resolver";
import { getTriage } from "./resolvers/index.js";

// The package marks itself __esModule, so the class may arrive as
// the default export or nested under `.default` depending on the
// bundler — handle both so `new Resolver()` always works.
const Resolver = ResolverImport.default ?? ResolverImport;

// Standard Forge resolver wiring: the frontend calls
// invoke("getTriage", { context }) and the platform dispatches
// it here by name. (The previous hand-rolled handler read
// req.payload, but the platform delivers invocations as
// { call: { functionKey, payload } } — so it never saw the
// issue key and the panel stayed blank.)
const resolver = new Resolver();

resolver.define("getTriage", async ({ payload }) => {
  return await getTriage(payload);
});

export const handler = resolver.getDefinitions();
