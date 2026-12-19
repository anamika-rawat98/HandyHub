import { HttpLink } from "@apollo/client";
import { ApolloClient, InMemoryCache } from "@apollo/client-integration-nextjs";

const createClient = (url: string | undefined) => {
  const httpLink = new HttpLink({
    uri: url,
  });
  return new ApolloClient({
    link: httpLink,
    cache: new InMemoryCache(),
  });
};

export default createClient;
