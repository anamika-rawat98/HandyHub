import { gql } from "@apollo/client";
import type { TypedDocumentNode } from "@apollo/client";
import type { GetCategoryData } from "@/types/category";

export const GET_CATEGORIES: TypedDocumentNode<GetCategoryData> = gql`
  query GetCategories {
    categories {
      _id
      name
      slug
      description
      icon
    }
  }
`;
