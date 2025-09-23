import axios from "axios";

const graphQLClient = axios.create({
  baseURL: process.env.REACT_APP_GRAPHQL_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

export default graphQLClient;
