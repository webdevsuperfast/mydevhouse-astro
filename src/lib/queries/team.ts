import type { TeamMember, TeamQuery } from '../types';
import { fetchGraphQL } from '../wordpress';

const TEAM_QUERY = /* GraphQL */ `
  query TeamRoster {
    teamMembers(first: 100) {
      nodes {
        id
        title
        slug
        date
        excerpt
        content
        featuredImage {
          node {
            sourceUrl
            altText
            srcSet
            sizes
            mediaDetails {
              width
              height
            }
          }
        }
        memberInformation {
          position
        }
        departments {
          nodes {
            name
            slug
          }
        }
      }
    }
  }
`;

export async function getTeam(): Promise<TeamMember[]> {
  const data = await fetchGraphQL<TeamQuery>(TEAM_QUERY);
  return data.teamMembers.nodes;
}
