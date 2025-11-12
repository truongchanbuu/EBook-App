import { ENV } from "@/configs";
import axios from "axios";

export const apiClient = axios.create({
  baseURL: ENV.baseUrl,
  timeout: ENV.apiTimeout,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error?.response?.data || error.message);
    throw error;
  }
);
