// src/redux/slices/permissionSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { fetchUserPermissionAPI, updateUserPermissionAPI } from "../api";

// ✅ Fetch user permissions
export const fetchUserPermission = createAsyncThunk(
  "permissions/fetchUserPermission",
  async (userId, { rejectWithValue }) => {
    try {
      const res = await fetchUserPermissionAPI(userId)
      return res.data.permission;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// ✅ Update user permission
export const updateUserPermission = createAsyncThunk(
  "permissions/updateUserPermission",
  async ({ userId, permissions }, { rejectWithValue }) => {
    try {
      const res =await updateUserPermissionAPI(userId, permissions)
      return res.data.permission;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const permissionSlice = createSlice({
  name: "permissions",
  initialState: {
    loading: false,
    permission: null,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch permission
      .addCase(fetchUserPermission.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUserPermission.fulfilled, (state, action) => {
        state.loading = false;
        state.permission = action.payload;
      })
      .addCase(fetchUserPermission.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update permission
      .addCase(updateUserPermission.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateUserPermission.fulfilled, (state, action) => {
        state.loading = false;
        state.permission = action.payload;
      })
      .addCase(updateUserPermission.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default permissionSlice.reducer;
