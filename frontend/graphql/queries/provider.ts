import { gql } from "@apollo/client";
import type { Subcategory } from "@/types/subcategory";
import type {
  GetProvidersData,
  GetProvidersVariables,
  Provider,
} from "@/types/provider";
import type { TypedDocumentNode } from "@apollo/client";
export const GET_PROVIDERS: TypedDocumentNode<
  GetProvidersData,
  GetProvidersVariables
> = gql`
  query getProviders($filters: ProviderSearchInput!) {
    providers(filters: $filters) {
      _id
      name
      description
      profileImage
      email
      phone
      city
      province
      serviceAreas
      services {
        subcategoryId
        specializations
        pricingType
        price
        supportedTaskSizes
      }
    }
  }
`;

export const GET_PROVIDER: TypedDocumentNode<
  { provider: Provider; subcategories: Pick<Subcategory, "_id" | "name">[] },
  { providerId: string }
> = gql`
  query getProvider($providerId: ID!) {
    subcategories {
      _id
      name
    }
    provider(providerId: $providerId) {
      _id
      name
      description
      profileImage
      email
      phone
      city
      province
      serviceAreas
      services {
        subcategoryId
        specializations
        pricingType
        price
        supportedTaskSizes
      }
    }
  }
`;
