"use client";
import { ReactNode } from "react";
import { ApolloProvider } from "@apollo/client/react";
import { apolloClient } from "../lib/apoloClient";

export default function ApolloProviderClient({
  children,
}: {
  children: ReactNode;
}) {
  return <ApolloProvider client={apolloClient}>{children}</ApolloProvider>;
}
