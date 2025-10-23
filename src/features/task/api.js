import api from "../../api/reactClinet";
// Assign task
export const assignTaskAPI = (taskData) => api.post("/task", taskData);

// Get tasks (optionally filter by user/status/dueDate)
export const getTasksAPI = (filters = {}) =>
  api.get("/task", { params: filters });

// Delete a task
export const deleteTaskAPI = (taskId) => api.delete(`/task/${taskId}`);

// Update task status
export const updateTaskStatusAPI = (taskId, status) =>
  api.patch(`/task/${taskId}`, { status });

// Fetch tasks by user
export const fetchTasksByUserAPI = async (userId) => {
  console.log("Fetching tasks for userId:", userId);
  const response = await api.get("/task/my", {
    params: { userId }, // send as query param
  });

  console.log("Response from API:", response.data);
  return response.data;
};

// api/task.js
export const addTaskCommentAPI = (taskId, comment) =>
  api.post(`/task/${taskId}/comment`, { comment });

export default api;
