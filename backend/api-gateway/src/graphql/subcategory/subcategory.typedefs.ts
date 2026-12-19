export const subcategoryTypeDefs = `#graphql
type Subcategory {
_id: ID!
name: String!
slug: String! 
description: String
categoryId: ID!
}
extend type Query {
subcategories: [Subcategory!]!
subcategoriesByCategory(slug: String!): [Subcategory!]!
}
`;
