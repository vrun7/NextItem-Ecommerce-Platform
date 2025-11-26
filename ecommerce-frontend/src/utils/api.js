import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000", // adjust if your server uses other port
});

// attach token from localStorage to each request if exists
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
