export const providerTypeDefs = `#graphql
enum PricingType {
hourly
fixed
per_visit
}

enum TaskSize {
small
medium
large
}

input ProviderSearchInput {
subcategorySlug: String!,
province: String,
cities: [String!],
pricingType: PricingType,
maxPrice: Float,
taskSize: TaskSize
}

type ProviderService {
subcategoryId: ID!,
specializations: [String!]!,
pricingType: PricingType!
price: Float!,
supportedTaskSizes: [TaskSize!]
}
type Provider {
    _id: ID!,
    name: String!,
    description: String!,
    profileImage: String,
    email: String!,
    phone: String!,
    city: String!,
    province: String!,
    serviceAreas: [String!]!,
    services: [ProviderService!]!,
}
extend type Query {
provider(providerId: ID!): Provider!,
providers(filters: ProviderSearchInput!): [Provider!]!
}
`;
