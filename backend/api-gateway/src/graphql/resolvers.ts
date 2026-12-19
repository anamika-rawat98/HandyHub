import { healthResolvers } from "./health/health.resolver.js";
import { categoryResolver } from "./category/category.resolver.js";
import { subcategoryResolver } from "./subcategory/subcategory.resolver.js";
import { providerResolver } from "./provider/provider.resolver.js";

export const resolvers = {
  Query: {
    ...healthResolvers.Query,
    ...categoryResolver.Query,
    ...subcategoryResolver.Query,
    ...providerResolver.Query,
  },
};
