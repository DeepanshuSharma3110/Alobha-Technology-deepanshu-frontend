import api from "../../api/reactClinet";
// Get permission for a user
export const fetchUserPermissionAPI = (userId) => api.get(`/permission/${userId}`);


// Update or assign permission to a user
export const updateUserPermissionAPI = (userId, permissions) =>
  api.put(`/permission/${userId}`, { permissions });
