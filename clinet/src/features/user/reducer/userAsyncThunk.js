import { createAsyncThunk } from "@reduxjs/toolkit";
import { check_availability_api, getAllUser, getUserById, login_api, logout_api, register_api } from "../api/api";

// Example async actions
export const loginUser = createAsyncThunk(
  "user/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await login_api(credentials);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);

export const fetchProfile = createAsyncThunk(
  "user/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/auth/profile");
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);



// REGISTER
export const registerUser = createAsyncThunk(
  "user/register",
  async (data, { rejectWithValue }) => {
    try {
      const response = await register_api(data);
      return response;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);


export const checkAvailability = createAsyncThunk(
  "user/checkAvailability",
  async ({ field, value }, { rejectWithValue }) => {
    try {
      const response = await check_availability_api({ field, value });
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || { available: false });
    }
  }
);

export const getUserInfo = createAsyncThunk(
  "user/getUserInfo",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getUserById();
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || { success: false, message: "Failed to fetch user" });
    }
  }
);


export const getAllUserInfo = createAsyncThunk(
  "user/getAllUserInfo",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getAllUser();
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || { success: false, message: "Failed to fetch user" });
    }
  }
);

export const logout = createAsyncThunk(
  "user/getAllUserInfo",
  async (_, { rejectWithValue }) => {
    try {
      const response = await logout_api();
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || { success: false, message: "Failed to fetch user" });
    }
  }
);