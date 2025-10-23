// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   fetchTasksByUser,
//   updateTaskStatus,
//   addTaskComment,
// } from "../../features/task/reducers/taskAsyncThunk";
// import { toast } from "react-toastify";

// const MyTasksPage = () => {
    
//   const dispatch = useDispatch();
//   const {
//     tasks: tasksObj,
//     loading,
//     error,
//   } = useSelector((state) => state.task);
//   console.log("");
  
//   const tasks = tasksObj?.tasks || [];

//   const [selectedTask, setSelectedTask] = useState(null);
//   const [newComment, setNewComment] = useState("");

//   useEffect(() => {
//     dispatch(fetchTasksByUser()); // "me" can be replaced with user._id from auth state
//   }, [dispatch]);

//   const handleStatusChange = async (task, newStatus) => {
//     try {
//       await dispatch(
//         updateTaskStatus({ taskId: task._id, status: newStatus })
//       ).unwrap();
//       toast.success(`Task marked as ${newStatus}`);
      
//       const user = JSON.parse(localStorage.getItem("user"));
//       const userId = user._id;
//       console.log(userId,"_____________________________");
      
//       dispatch(fetchTasksByUser(userId));
//       setSelectedTask(null);
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to update status");
//     }
//   };

//   const handleAddComment = async () => {
//     if (!newComment.trim()) return;
//     try {
//       await dispatch(
//         addTaskComment({ taskId: selectedTask._id, comment: newComment })
//       ).unwrap();
//       toast.success("Comment added");
//       dispatch(fetchTasksByUser("me"));
//       setNewComment("");
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to add comment");
//     }
//   };

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-4">My Tasks</h1>

//       {loading && <p>Loading tasks...</p>}
//       {error && <p className="text-red-500">{error.message || error}</p>}

//       <div className="overflow-x-auto">
//         <table className="min-w-full table-auto border-collapse border border-gray-300">
//           <thead>
//             <tr className="bg-gray-200">
//               <th className="border px-4 py-2">Title</th>
//               <th className="border px-4 py-2">Description</th>
//               <th className="border px-4 py-2">Status</th>
//               <th className="border px-4 py-2">Priority</th>
//               <th className="border px-4 py-2">Due Date</th>
//             </tr>
//           </thead>
//           <tbody>
//             {tasks.map((task) => (
//               <tr
//                 key={task._id}
//                 className="hover:bg-gray-50 cursor-pointer"
//                 onClick={() => setSelectedTask(task)}
//               >
//                 <td className="border px-4 py-2">{task.title}</td>
//                 <td className="border px-4 py-2">{task.description}</td>
//                 <td className="border px-4 py-2">{task.status}</td>
//                 <td className="border px-4 py-2">{task.priority}</td>
//                 <td className="border px-4 py-2">
//                   {task.dueDate
//                     ? new Date(task.dueDate).toLocaleDateString()
//                     : "-"}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Task Modal */}
//       {selectedTask && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//           <div className="bg-white rounded-lg p-6 w-full max-w-lg">
//             <h2 className="text-xl font-bold mb-2">{selectedTask.title}</h2>
//             <p className="mb-2">{selectedTask.description}</p>
//             <p className="mb-2">
//               Status: <b>{selectedTask.status}</b>
//             </p>
//             <p className="mb-4">
//               Priority: <b>{selectedTask.priority}</b>
//             </p>

//             {/* Change Status */}
//             <div className="mb-4">
//               <button
//                 className="bg-green-500 text-white px-4 py-2 rounded mr-2"
//                 onClick={() =>
//                   handleStatusChange(
//                     selectedTask,
//                     selectedTask.status === "completed"
//                       ? "pending"
//                       : "completed"
//                   )
//                 }
//               >
//                 {selectedTask.status === "completed"
//                   ? "Mark Pending"
//                   : "Mark Complete"}
//               </button>
//               <button
//                 className="bg-gray-300 px-4 py-2 rounded"
//                 onClick={() => setSelectedTask(null)}
//               >
//                 Close
//               </button>
//             </div>

//             {/* Add Comment */}
//             <div>
//               <textarea
//                 value={newComment}
//                 onChange={(e) => setNewComment(e.target.value)}
//                 placeholder="Add a comment..."
//                 className="border p-2 w-full rounded mb-2"
//               />
//               <button
//                 className="bg-blue-500 text-white px-4 py-2 rounded"
//                 onClick={handleAddComment}
//               >
//                 Add Comment
//               </button>
//             </div>

//             {/* Existing comments */}
//             <div className="mt-4 max-h-40 overflow-y-auto border-t pt-2">
//               {selectedTask.logs && selectedTask.logs.length > 0 ? (
//                 selectedTask.logs.map((log, idx) => (
//                   <div key={idx} className="mb-2 border-b pb-1">
//                     <p className="text-sm">{log.comment}</p>
//                     <p className="text-xs text-gray-500">
//                       By: {log.user?.username || "Unknown"} on{" "}
//                       {new Date(log.createdAt).toLocaleString()}
//                     </p>
//                   </div>
//                 ))
//               ) : (
//                 <p className="text-gray-500 text-sm">No comments yet.</p>
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MyTasksPage;
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchTasksByUser,
  updateTaskStatus,
  addTaskComment,
} from "../../features/task/reducers/taskAsyncThunk";
import { toast } from "react-toastify";

const MyTasksPage = () => {
  const dispatch = useDispatch();
  const { tasks: tasksObj, loading, error } = useSelector((state) => state.task);

  console.log("Redux task state:", { tasksObj, loading, error });

  const tasks = tasksObj?.tasks || [];
  console.log("Parsed tasks array:", tasks);

  const [selectedTask, setSelectedTask] = useState(null);
  const [newComment, setNewComment] = useState("");

  // Fetch tasks for the logged-in user
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user?._id) {
      console.log("Logged-in user from localStorage:", user);
      dispatch(fetchTasksByUser({ userId: user._id }))
        .unwrap()
        .then((res) => console.log("Fetched tasks response:", res))
        .catch((err) => console.error("Error fetching tasks:", err));
    } else {
      console.warn("No user found in localStorage.");
    }
  }, [dispatch]);

  const handleStatusChange = async (task, newStatus) => {
    console.log("handleStatusChange called with:", { task, newStatus });
    try {
      await dispatch(updateTaskStatus({ taskId: task._id, status: newStatus }))
        .unwrap()
        .then((res) => console.log("Status updated response:", res));

      toast.success(`Task marked as ${newStatus}`);

      const user = JSON.parse(localStorage.getItem("user"));
      const userId = user?._id;
      console.log("Refetching tasks for userId:", userId);

      if (userId) {
        dispatch(fetchTasksByUser({ userId }))
          .unwrap()
          .then((res) => console.log("Refetched tasks:", res))
          .catch((err) => console.error("Error refetching tasks:", err));
      }

      setSelectedTask(null);
    } catch (err) {
      console.error("Failed to update status:", err);
      toast.error("Failed to update status");
    }
  };

  const handleAddComment = async () => {
    console.log("handleAddComment called for task:", selectedTask, "with comment:", newComment);
    if (!newComment.trim()) return;

    try {
      await dispatch(addTaskComment({ taskId: selectedTask._id, comment: newComment }))
        .unwrap()
        .then((res) => console.log("Comment added response:", res));

      toast.success("Comment added");

      const user = JSON.parse(localStorage.getItem("user"));
      const userId = user?._id;
      console.log("Refetching tasks after comment for userId:", userId);

      if (userId) {
        dispatch(fetchTasksByUser({ userId }))
          .unwrap()
          .then((res) => console.log("Tasks after comment added:", res))
          .catch((err) => console.error("Error fetching tasks after comment:", err));
      }

      setNewComment("");
    } catch (err) {
      console.error("Failed to add comment:", err);
      toast.error("Failed to add comment");
    }
  };

  console.log("Selected task:", selectedTask);
  console.log("New comment state:", newComment);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Tasks</h1>

      {loading && <p>Loading tasks...</p>}
      {error && <p className="text-red-500">{error.message || error}</p>}

      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-200">
              <th className="border px-4 py-2">Title</th>
              <th className="border px-4 py-2">Description</th>
              <th className="border px-4 py-2">Status</th>
              <th className="border px-4 py-2">Priority</th>
              <th className="border px-4 py-2">Due Date</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr
                key={task._id}
                className="hover:bg-gray-50 cursor-pointer"
                onClick={() => {
                  console.log("Task row clicked:", task);
                  setSelectedTask(task);
                }}
              >
                <td className="border px-4 py-2">{task.title}</td>
                <td className="border px-4 py-2">{task.description}</td>
                <td className="border px-4 py-2">{task.status}</td>
                <td className="border px-4 py-2">{task.priority}</td>
                <td className="border px-4 py-2">
                  {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Task Modal */}
      {selectedTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-lg">
            <h2 className="text-xl font-bold mb-2">{selectedTask.title}</h2>
            <p className="mb-2">{selectedTask.description}</p>
            <p className="mb-2">
              Status: <b>{selectedTask.status}</b>
            </p>
            <p className="mb-4">
              Priority: <b>{selectedTask.priority}</b>
            </p>

            {/* Change Status */}
            <div className="mb-4">
              <button
                className="bg-green-500 text-white px-4 py-2 rounded mr-2"
                onClick={() =>
                  handleStatusChange(
                    selectedTask,
                    selectedTask.status === "completed" ? "pending" : "completed"
                  )
                }
              >
                {selectedTask.status === "completed" ? "Mark Pending" : "Mark Complete"}
              </button>
              <button
                className="bg-gray-300 px-4 py-2 rounded"
                onClick={() => {
                  console.log("Closing task modal");
                  setSelectedTask(null);
                }}
              >
                Close
              </button>
            </div>

            {/* Add Comment */}
            <div>
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                className="border p-2 w-full rounded mb-2"
              />
              <button
                className="bg-blue-500 text-white px-4 py-2 rounded"
                onClick={handleAddComment}
              >
                Add Comment
              </button>
            </div>

            {/* Existing comments */}
            <div className="mt-4 max-h-40 overflow-y-auto border-t pt-2">
              {selectedTask.logs && selectedTask.logs.length > 0 ? (
                selectedTask.logs.map((log, idx) => (
                  <div key={idx} className="mb-2 border-b pb-1">
                    <p className="text-sm">{log.comment}</p>
                    <p className="text-xs text-gray-500">
                      By: {log.user?.username || "Unknown"} on{" "}
                      {new Date(log.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-sm">No comments yet.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyTasksPage;
