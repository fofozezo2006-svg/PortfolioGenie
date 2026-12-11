import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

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
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate?: string;
  description?: string;
}
export interface Profile {
  name: string;
  jobTitle?: string;
  bio?: string;
  skills: string[];
  email?: string;
  githubProfile?: string;
  linkedinProfile?: string;
  imageUrl?: string;
}
export interface PortfolioData {
  title: string;
  description?: string;
  template?: "modern" | "warm-editorial" | "creative" | "glass-tech";
  profile?: Profile;
  projects?: Project[];
  education?: Education[];
}
export interface Portfolio extends PortfolioData {
  _id: string;
  slug: string;
  isPublished: boolean;
}
export interface PortfolioImages {
  profile?: File;
  projects?: (File | undefined)[]; // same order as data.projects
}

export const imageUrl = (folder: "profiles" | "projects", name?: string) =>
  name
    ? new URL(`/uploads/${folder}/${name}`, new URL(import.meta.env.VITE_API_URL, window.location.origin)).href
    : undefined;

const toFormData = (data: Partial<PortfolioData>, images: PortfolioImages) => {
  const form = new FormData();
  // empty strings would fail URL/date validation, so leave them out
  form.append("data", JSON.stringify(data, (_, v) => (v === "" ? undefined : v)));
  if (images.profile) form.append("profileImage", images.profile);
  images.projects?.forEach((file, i) => file && form.append(`projectImage_${i}`, file));
  return form;
};
const multipart = { headers: { "Content-Type": "multipart/form-data" } };

export const createPortfolio = async (data: PortfolioData, images: PortfolioImages = {}) => {
  const response = await api.post<{ data: Portfolio }>("/portfolios", toFormData(data, images), multipart);
  return response.data.data;
};
export const updatePortfolio = async (id: string, data: Partial<PortfolioData>, images: PortfolioImages = {}) => {
  const response = await api.patch<{ data: Portfolio }>(`/portfolios/${id}`, toFormData(data, images), multipart);
  return response.data.data;
};
export const getMyPortfolios = async () => {
  const response = await api.get<{ data: Portfolio[] }>("/portfolios");
  return response.data.data;
};
export const getPortfolio = async (id: string) => {
  const response = await api.get<{ data: Portfolio }>(`/portfolios/${id}`);
  return response.data.data;
};
export const getPortfolioBySlug = async (slug: string) => {
  const response = await api.get<{ data: Portfolio }>(`/portfolios/slug/${slug}`);
  return response.data.data;
};
export const publishPortfolio = async (id: string) => {
  const response = await api.patch<{ data: Portfolio }>(`/portfolios/${id}/publish`);
  return response.data.data;
};
export const deletePortfolio = async (id: string) => {
  await api.delete(`/portfolios/${id}`);
};

export type GeneratedProject = {
  title: string;
  description: string;
  repoUrl?: string;
  liveUrl?: string;
};

export const generateProjectsFromGithub = async (username: string) => {
  const { data } = await api.post<{ projects: GeneratedProject[] }>(
    "/ai/github-projects",
    { username }
  );
  return data.projects;
};