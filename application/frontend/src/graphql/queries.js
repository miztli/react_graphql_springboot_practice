import { gql } from '@apollo/client';

export const GET_PRODUCTS = gql`
  query GetProducts {
    products {
      id
      name
      price
      factory {
        id
        name
      }
    }
  }
`;

export const GET_PRODUCT = gql`
  query GetProduct($id: ID!) {
    product(id: $id) {
      id
      name
      price
      factory {
        id
        name
      }
    }
  }
`;

export const GET_FACTORIES = gql`
  query GetFactories {
    factories {
      id
      name
    }
  }
`;
