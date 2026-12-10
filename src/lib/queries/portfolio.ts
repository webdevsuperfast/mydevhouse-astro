import type { PortfolioItem, PortfolioQuery } from '../types';
import { fetchGraphQL } from '../wordpress';

const PORTFOLIO_QUERY = /* GraphQL */ `
  query PortfolioIndex {
    allPortfolio(first: 100) {
      nodes {
        id
        title
        slug
        date
        content
        featuredImage {
          node {
            sourceUrl
            altText
            thumbnail: sourceUrl(size:PORTFOLIO_THUMBNAIL)
            mediaDetails {
              width
              height
            }
          }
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

export async function getPortfolio(): Promise<PortfolioItem[]> {
  const data = await fetchGraphQL<PortfolioQuery>(PORTFOLIO_QUERY);
  return data.allPortfolio.nodes;
}
