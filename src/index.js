import { getTriage } from "./resolvers/index.js";

// Thin entry point required by the Forge function module.
// The real logic lives in src/resolvers/index.js so it can be
// unit-tested without the Forge runtime.
export const handler = async (req) => {
  const payload = typeof req?.payload === "string" ? JSON.parse(req.payload) : (req?.payload || {});
  return await getTriage(payload);
};
