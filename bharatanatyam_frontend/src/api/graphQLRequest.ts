import graphQLClient from "./graphQLClient";
import { GraphQLRequestProps } from "./GraphQLRequestProps";

export const graphQLRequest = async <T>({
  query,
  variables,
}: GraphQLRequestProps): Promise<T> => {
  try {
    const response = await graphQLClient.post("", {
      query,
      variables,
    });
    if (response.data.errors) {
      throw new Error(response.data.errors[0].message);
    }
    return response.data.data as T;
  } catch (error: any) {
    throw new Error(`GraphQL request failed: ${error}`);
  }
};
