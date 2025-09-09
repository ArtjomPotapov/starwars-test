import { gql } from "@apollo/client";

export const ALL_PEOPLE = gql`
  query AllPeople($first: Int!, $after: String) {
    allPeople(first: $first, after: $after) {
      pageInfo {
        endCursor
        hasNextPage
      }
      edges {
        node {
          id
          name
          birthYear
          species {
            name
          }
          homeworld {
            name
          }
          filmConnection {
            totalCount
          }
        }
      }
    }
  }
`;

export const PERSON = gql`
  query Person($id: ID!) {
    person(id: $id) {
      id
      name
      birthYear
      species {
        name
        classification
        language
      }
      homeworld {
        name
        population
        diameter
        climates
        gravity
        terrains
      }
      filmConnection {
        films {
          id
          title
          releaseDate
        }
      }
    }
  }
`;
