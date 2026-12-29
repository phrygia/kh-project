import { api } from "./axios";

export const checkId = (memberId) =>
  api.get("/api/members/check-id", { params: { memberId } });

export const createMember = (member) => api.post("/api/members", member);

export const login = (member) => api.post("/api/auth/login", member);
