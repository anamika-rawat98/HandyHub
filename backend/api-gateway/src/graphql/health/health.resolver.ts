import aiClient from "../../clients/aiClient.js";
import providerClient from "../../clients/providerClient.js";
export const healthResolvers = {
  Query: {
    health: () => {
      return {
        service: "API Gateway",
        status: "healthy",
      };
    },
    providerHealth: async () => {
      let res = await providerClient.get("/api/health");
      return res.data;
    },
    aiHealth: async () => {
      let res = await aiClient.get("/api/health");
      return res.data;
    },
  },
};
