import axios from "axios";
/*
    axios 인스턴스 생성, axios 인터셉터 설정
*/

const API_URL = "http://localhost:8009";

export const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
