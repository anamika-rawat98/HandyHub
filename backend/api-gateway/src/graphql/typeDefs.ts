export const typeDefs = `#graphql
type Health {
service: String!
status: String!
}

type Query {
health: Health!
providerHealth: Health!
aiHealth: Health!
}
`;


