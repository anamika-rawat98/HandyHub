import providerClient from "../../clients/providerClient.js";

type PricingType = "hourly" | "fixed" | "per_visit";

type TaskSize = "small" | "medium" | "large";

type ProviderSearchInput = {
  subcategorySlug: string;
  province?: string | null;
  cities?: string[] | null;
  pricingType?: PricingType | null;
  maxPrice?: number | null;
  taskSize?: TaskSize | null;
};

export const providerResolver = {
  Query: {
    provider: async (parent: unknown, args: { providerId: string }) => {
      const providerID = args.providerId;
      const res = await providerClient.get(
        `/api/provider/${encodeURIComponent(providerID)}`,
      );
      return res.data.data;
    },
    providers: async (
      parent: unknown,
      args: { filters: ProviderSearchInput },
    ) => {
      const { subcategorySlug, ...queryParams } = args.filters;
      const res = await providerClient.get(
        `/api/subcategories/${encodeURIComponent(subcategorySlug)}/providers`,
        {
          params: queryParams,
          paramsSerializer: {
            indexes: null,
          },
        },
      );
      return res.data.data;
    },
  },
};
