import { createSlice } from "@reduxjs/toolkit";
import { fetchProfile, loginUser } from "./userAsyncThunk";


const userSlice = createSlice({
  name: "user",
  initialState: {
    user: null,
    login: {
      loading: false,
      error: null,
    },
    logout: {
      loading: false,
      error: null,
    },
    profile: {
      loading: false,
      error: null,
    },
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.login = { loading: false, error: null };
      state.profile = { loading: false, error: null };
    },
  },
  extraReducers: (builder) => {
    // LOGIN
    builder.addCase(loginUser.pending, (state) => {
      state.login.loading = true;
      state.login.error = null;
    });
    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.login.loading = false;
      state.user = action.payload;
    });
    builder.addCase(loginUser.rejected, (state, action) => {
      state.login.loading = false;
      state.login.error = action.payload;
    });

    // FETCH PROFILE
    builder.addCase(fetchProfile.pending, (state) => {
      state.profile.loading = true;
      state.profile.error = null;
    });
    builder.addCase(fetchProfile.fulfilled, (state, action) => {
      state.profile.loading = false;
      state.user = action.payload;
    });
    builder.addCase(fetchProfile.rejected, (state, action) => {
      state.profile.loading = false;
      state.profile.error = action.payload;
    });
  },
});

export const { logout } = userSlice.actions;
export default userSlice.reducer;
