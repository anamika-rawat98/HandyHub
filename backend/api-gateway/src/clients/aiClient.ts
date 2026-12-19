import { createClient } from "./createClient.js";

const aiClient = createClient(
  process.env.AI_SERVICE_URL || "http://localhost:4002",
  30000,
);

export default aiClient;
