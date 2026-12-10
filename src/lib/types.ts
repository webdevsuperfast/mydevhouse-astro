export interface WPImageNode {
  sourceUrl: string;
  altText: string | null;
  thumbnail?: string | null;
  mediaDetails?: { width: number; height: number } | null;
}

export interface WPImage {
  node: WPImageNode | null;
}

export interface WPTerm {
  name: string;
  slug: string;
}

export interface WPTermConnection {
  nodes: WPTerm[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  slug: string;
  date: string;
  content: string | null;
  featuredImage: WPImage | null;
  departments: WPTermConnection;
}

export interface TeamMember {
  id: string;
  title: string;
  slug: string;
  date: string;
  excerpt: string | null;
  content: string | null;
  featuredImage: WPImage | null;
  departments: WPTermConnection;
}

export interface Testimonial {
  id: string;
  title: string;
  slug: string;
  date: string;
  content: string | null;
  featuredImage: WPImage | null;
}

export interface PortfolioQuery {
  allPortfolio: { nodes: PortfolioItem[] };
}

export interface TeamQuery {
  teamMembers: { nodes: TeamMember[] };
}

export interface TestimonialsQuery {
  testimonials: { nodes: Testimonial[] };
}
