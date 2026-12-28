import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8009/api",
});

export const checkId = (memberId) =>
  api.get("/members/check-id", { params: { memberId } });

export const createMember = (member) => api.post("/members", member);
