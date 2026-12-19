import createClient from "./createClient";
import { registerApolloClient } from "@apollo/client-integration-nextjs";

export const { getClient } = registerApolloClient(() =>
  createClient(process.env.GRAPHQL_URL),
);
