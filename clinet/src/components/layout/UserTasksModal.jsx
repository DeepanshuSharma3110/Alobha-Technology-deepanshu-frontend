
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  fetchTasksByUser,
  deleteTask,
  updateTaskStatus,
} from "../../features/task/reducers/taskAsyncThunk";
import AssignTaskForm from "../../components/layout/AssignTaskForm";

const UserTasksModal = ({ user, onClose }) => {
  const dispatch = useDispatch();
  const { tasks = [], loading, error } = useSelector((state) => state.task);

  const [editTask, setEditTask] = useState(null);
  const [filterStatus, setFilterStatus] = useState("");
  const [filterDate, setFilterDate] = useState("");

  useEffect(() => {
    if (user?._id) {
      dispatch(fetchTasksByUser({ userId: user._id }))
        .unwrap()
        .then((res) => console.log("Fetched tasks:", res))
        .catch((err) => console.error("Error fetching tasks:", err));
    }
  }, [dispatch, user]);

  const handleDelete = async (taskId) => {
    try {
      await dispatch(deleteTask(taskId)).unwrap();
      toast.success("Task deleted successfully!");
      dispatch(fetchTasksByUser({ userId: user._id }));
    } catch (err) {
      toast.error("Failed to delete task");
    }
  };

  const handleMarkComplete = async (task) => {
    try {
      const newStatus = task.status === "completed" ? "pending" : "completed";
      await dispatch(updateTaskStatus({ taskId: task._id, status: newStatus })).unwrap();
      toast.success(`Task marked as ${newStatus}`);
      dispatch(fetchTasksByUser({ userId: user._id }));
    } catch (err) {
      toast.error("Failed to update task");
    }
  };

  // Filtered tasks
  const filteredTasks = tasks.filter((task) => {
    const statusMatch = filterStatus ? task.status === filterStatus : true;

    let dateMatch = true;
    if (filterDate) {
      if (task.dueDate) {
        dateMatch = new Date(task.dueDate).toISOString().split("T")[0] === filterDate;
      } else {
        dateMatch = false;
      }
    }
    return statusMatch && dateMatch;
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 overflow-auto">
      <div className="bg-white rounded-lg p-6 w-full max-w-4xl">
        <h2 className="text-xl font-bold mb-4">Tasks of {user.username}</h2>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-4">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border px-2 py-1 rounded"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="border px-2 py-1 rounded"
          />
        </div>

        {loading && <p>Loading tasks...</p>}
        {error && <p className="text-red-500">{error.message || error}</p>}

        <div className="overflow-x-auto max-h-[500px]">
          <table className="min-w-full table-auto border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="border border-gray-300 px-4 py-2">Title</th>
                <th className="border border-gray-300 px-4 py-2">Description</th>
                <th className="border border-gray-300 px-4 py-2">Status</th>
                <th className="border border-gray-300 px-4 py-2">Priority</th>
                <th className="border border-gray-300 px-4 py-2">Due Date</th>
                <th className="border border-gray-300 px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.map((task) => (
                <tr key={task._id} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-2">{task.title}</td>
                  <td className="border border-gray-300 px-4 py-2">{task.description}</td>
                  <td className="border border-gray-300 px-4 py-2">{task.status}</td>
                  <td className="border border-gray-300 px-4 py-2">{task.priority}</td>
                  <td className="border border-gray-300 px-4 py-2">
                    {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "-"}
                  </td>
                  <td className="border border-gray-300 px-4 py-2 flex flex-wrap gap-2">
                    <button onClick={() => handleDelete(task._id)} className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 text-sm">Delete</button>
                    <button onClick={() => setEditTask(task)} className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600 text-sm">Edit</button>
                    <button onClick={() => handleMarkComplete(task)} className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600 text-sm">
                      {task.status === "completed" ? "Mark Pending" : "Mark Complete"}
                    </button>
                    <button onClick={() => console.log("Add note clicked:", task)} className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600 text-sm">Add Note</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredTasks.length === 0 && <p className="mt-4 text-gray-500">No tasks found.</p>}
        </div>

        <div className="flex justify-end mt-4 gap-2">
          <button onClick={onClose} className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400">Close</button>
        </div>

        {/* Edit Task Modal */}
        {editTask && (
          <AssignTaskForm
            user={user}
            task={editTask}
            onClose={() => setEditTask(null)}
            onSubmit={(updatedTask) => {
              setEditTask(null);
              dispatch(fetchTasksByUser({ userId: user._id })); // refresh tasks
            }}
          />
        )}
      </div>
    </div>
  );
};

export default UserTasksModal;
