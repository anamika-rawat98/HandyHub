import providerClient from "../../clients/providerClient.js";

export const subcategoryResolver = {
  Query: {
    subcategories: async () => {
      const res = await providerClient("/api/subcategories");
      return res.data.data;
    },
    subcategoriesByCategory: async (
      parent: unknown,
      args: { slug: string },
    ) => {
      const slug = args.slug;
      const res = await providerClient.get(
        `/api/categories/${encodeURIComponent(slug)}/subcategories`,
      );
      return res.data.data;
    },
  },
};
