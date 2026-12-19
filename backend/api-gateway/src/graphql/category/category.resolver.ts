import providerClient from "../../clients/providerClient.js";

export const categoryResolver = {
  Query: {
    categories: async () => {
      const res = await providerClient.get("/api/categories");
      return res.data.data;
    },
  },
};
