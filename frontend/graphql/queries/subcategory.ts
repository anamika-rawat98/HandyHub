import { gql } from "@apollo/client";
import type { TypedDocumentNode } from "@apollo/client";
import {
  GetSubcategoryData,
  GetSubcategoriesVariables,
} from "@/types/subcategory";

export const GET_SUBCATEGORIES: TypedDocumentNode<
  GetSubcategoryData,
  GetSubcategoriesVariables
> = gql`
  query GetSubcategories($slug: String!) {
    subcategoriesByCategory(slug: $slug) {
      _id
      name
      slug
      description
      categoryId
    }
  }
`;
