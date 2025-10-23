// import { createSlice } from "@reduxjs/toolkit";
// import { assignTask, fetchTasksByUser, getTasks } from "./taskAsyncThunk";

// const initialState = {
//   tasks: [],
//   loading: false,
//   error: null,
// };

// const taskSlice = createSlice({
//   name: "tasks",
//   initialState,
//   reducers: {
//     clearTaskError: (state) => {
//       state.error = null;
//     },
//     clearTasks: (state) => {
//       state.tasks = [];
//     },
//   },
//   extraReducers: (builder) => {
//     // Assign Task
//     builder.addCase(assignTask.pending, (state) => {
//       state.loading = true;
//       state.error = null;
//     });
//     builder.addCase(assignTask.fulfilled, (state, action) => {
//       state.loading = false;
//       state.tasks.push(action.payload);
//     });
//     builder.addCase(assignTask.rejected, (state, action) => {
//       state.loading = false;
//       state.error = action.payload;
//     });

//     // Get Tasks
//     builder.addCase(getTasks.pending, (state) => {
//       state.loading = true;
//       state.error = null;
//     });
//     builder.addCase(getTasks.fulfilled, (state, action) => {
//       state.loading = false;
//       state.tasks = action.payload;
//     });
//     builder
//       .addCase(getTasks.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })

//       .addCase(fetchTasksByUser.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchTasksByUser.fulfilled, (state, action) => {
//         state.loading = false;
//         state.tasks = action.payload; 
//       })
//       .addCase(fetchTasksByUser.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   },
// });

// export const { clearTaskError, clearTasks } = taskSlice.actions;
// export default taskSlice.reducer;
import { createSlice } from "@reduxjs/toolkit";
import { fetchTasksByUser, deleteTask, updateTaskStatus } from "./taskAsyncThunk";

const initialState = {
  tasks: [], // always an array
  loading: false,
  error: null,
};

const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {
    clearTaskError: (state) => {
      state.error = null;
    },
    clearTasks: (state) => {
      state.tasks = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Tasks
      .addCase(fetchTasksByUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasksByUser.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload; // array
      })
      .addCase(fetchTasksByUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete Task
      .addCase(deleteTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = state.tasks.filter((t) => t._id !== action.payload._id);
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update Status
      .addCase(updateTaskStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTaskStatus.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.tasks.findIndex((t) => t._id === action.payload._id);
        if (index !== -1) state.tasks[index] = action.payload;
      })
      .addCase(updateTaskStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearTaskError, clearTasks } = taskSlice.actions;
export default taskSlice.reducer;
