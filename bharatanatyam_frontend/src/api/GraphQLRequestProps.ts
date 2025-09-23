export interface GraphQLRequestProps {
  query: string;
  variables?: { [key: string]: any };
}
