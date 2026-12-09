import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: "user" | "admin";
  active: boolean;
  isSupscribed: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface UpdateUserData {
  name?: string;
  email?: string;
  phone?: string;
}

export interface ChangePasswordData {
  currentPassword: string;
  password: string;
  confirmPassword: string;
}

export const getMe = async () => {
  const response = await api.get<{ data: User }>("/me");
  return response.data.data;
};

export const updateMe = async (data: UpdateUserData) => {
  const response = await api.patch<{ data: User }>("/me/update", data);
  return response.data.data;
};

export const changeMyPassword = async (
  data: ChangePasswordData
) => {
  const response = await api.patch<{
    data: User;
    token: string;
  }>("/me/changePassword", data);

  return response.data;
};

export const deleteMe = async () => {
  await api.delete("/me/delete");
};