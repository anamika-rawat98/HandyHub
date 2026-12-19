export const categoryTypeDefs = `#graphql
type Category {
_id: ID!
name: String!
slug: String!
description: String
icon: String
}
extend type Query {
categories: [Category!]!
}
`;
