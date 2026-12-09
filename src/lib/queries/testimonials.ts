import type { Testimonial, TestimonialsQuery } from '../types';
import { fetchGraphQL } from '../wordpress';

const TESTIMONIALS_QUERY = /* GraphQL */ `
  query TestimonialWall {
    testimonials(first: 100) {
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
            mediaDetails {
              width
              height
            }
          }
        }
      }
    }
  }
`;

export async function getTestimonials(): Promise<Testimonial[]> {
  const data = await fetchGraphQL<TestimonialsQuery>(TESTIMONIALS_QUERY);
  return data.testimonials.nodes;
}
