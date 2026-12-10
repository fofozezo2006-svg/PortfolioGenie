// Mirrors the Mongoose Portfolio model. Dates and ObjectIds arrive as strings
// when the document is serialized to JSON, so both forms are accepted.

export type PortfolioTemplate =
  | "modern"
  | "warm-editorial"
  | "creative"
  | "glass-tech";

export interface Project {
  _id?: string;
  title: string;
  description: string;
  technologies?: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
}

export interface Education {
  _id?: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string | Date;
  endDate?: string | Date;
  description?: string;
}

export interface Profile {
  name: string;
  skills?: string[];
  bio?: string;
  linkedinProfile?: string;
  githubProfile?: string;
  email?: string;
  jobTitle?: string;
  imageUrl?: string;
}

export interface PortfolioData {
  _id?: string;
  title: string;
  slug: string;
  description?: string;
  user?: string;
  template?: PortfolioTemplate;
  isPublished?: boolean;
  projects?: Project[];
  education?: Education[];
  profile?: Profile;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

// Not part of the Mongoose model, kept as optional extras.
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}
