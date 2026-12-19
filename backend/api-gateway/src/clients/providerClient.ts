import { createClient } from "./createClient.js";

const providerClient = createClient(
  process.env.PROVIDER_SERVICE_URL || "http://localhost:4001",
  5000, //Tells axios to wait for 5 seconds before timing out and rejecting it with an error.
);
export default providerClient;
