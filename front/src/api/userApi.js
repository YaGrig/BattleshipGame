import { apiService } from "./index";

export const usersApi = {
  getCurrentUser: () => apiService.get("/users"),
  logout: () => apiService.get("/users/logout"),
  // getUserById: (id) => apiService.get(`/users/${id}`),
  login: (userData) => apiService.post("/users/login", userData),
  createUser: (userData) => apiService.post("/users", userData),
};
