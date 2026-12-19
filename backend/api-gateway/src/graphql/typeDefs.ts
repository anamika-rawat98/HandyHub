import { healthTypeDefs } from "./health/health.typeDefs.js";
import { categoryTypeDefs } from "./category/category.typeDefs.js";
import { subcategoryTypeDefs } from "./subcategory/subcategory.typedefs.js";
import { providerTypeDefs } from "./provider/provider.typeDefs.js";

export const typeDefs = [
  healthTypeDefs,
  categoryTypeDefs,
  subcategoryTypeDefs,
  providerTypeDefs,
];
