export const healthTypeDefs = `#graphql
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
