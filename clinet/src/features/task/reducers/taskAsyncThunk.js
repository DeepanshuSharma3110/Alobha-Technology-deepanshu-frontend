import { createAsyncThunk } from "@reduxjs/toolkit";
import { addTaskCommentAPI, assignTaskAPI, deleteTaskAPI, fetchTasksByUserAPI, getTasksAPI } from "../api.js";

// Admin assigns a new task
export const assignTask = createAsyncThunk(
  "tasks/assignTask",
  async (taskData, { rejectWithValue }) => {
    try {
      const response = await assignTaskAPI(taskData);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || { success: false, message: "Failed to assign task" });
    }
  }
);

// Get tasks (with optional filters)
export const getTasks = createAsyncThunk(
  "tasks/getTasks",
  async (filters, { rejectWithValue }) => {
    try {
      const response = await getTasksAPI(filters);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || { success: false, message: "Failed to fetch tasks" });
    }
  }
);


// Delete task by ID
export const deleteTask = createAsyncThunk(
  "task/deleteTaskAPI",
  async (taskId, { rejectWithValue }) => {
    try {
      const response = await deleteTaskAPI(taskId)
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Thunk
export const fetchTasksByUser = createAsyncThunk(
  "task/fetchTasksByUser",
  async ({ userId="" }, { rejectWithValue }) => {
    try {
      const data = await fetchTasksByUserAPI(userId);
      return data.tasks; // ✅ return only tasks array
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);


// Update task status
export const updateTaskStatus = createAsyncThunk(
  "task/updateTaskStatus",
  async ({ taskId, status }, { rejectWithValue }) => {
    try {
      const response = await api.patch(`/tasks/${taskId}/status`, { status });
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// features/task/reducers/taskAsyncThunk.js
export const addTaskComment = createAsyncThunk(
  "task/addTaskComment",
  async ({ taskId, comment }, { rejectWithValue }) => {
    try {
      const response = await addTaskCommentAPI(taskId, comment);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
