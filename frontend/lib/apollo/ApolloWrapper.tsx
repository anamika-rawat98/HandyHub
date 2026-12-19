"use client";
import createClient from "./createClient";
import { ApolloNextAppProvider } from "@apollo/client-integration-nextjs";

const ApolloWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <ApolloNextAppProvider
      makeClient={() => createClient(process.env.NEXT_PUBLIC_GRAPHQL_URL)}
    >
      {children}
    </ApolloNextAppProvider>
  );
};

export default ApolloWrapper;
