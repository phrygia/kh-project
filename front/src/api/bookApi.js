import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8009/api",
});

export const searchBooks = (query, page) =>
  api.get("/books", { params: { query, page } });

export const searchBook = (isbn) => api.get(`/books/${isbn}`);
