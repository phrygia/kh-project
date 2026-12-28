import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8009/api",
});

export const searchBooks = (query) => api.get("/books", { params: { query } });
