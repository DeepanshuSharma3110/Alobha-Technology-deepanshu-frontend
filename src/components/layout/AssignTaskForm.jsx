import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { assignTask, getTasks } from "../../features/task/reducers/taskAsyncThunk"; // adjust path
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AssignTaskForm = ({ user, onClose }) => {
  const dispatch = useDispatch();

  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "pending",
    priority: "medium",
    dueDate: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Dispatch the assignTask thunk
      await dispatch(assignTask({ ...task, assignedTo: user._id })).unwrap();

      // Optionally, refresh the tasks list
      await dispatch(getTasks());

      // Show success toast
      toast.success(`Task assigned to ${user.username} successfully!`, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });

      onClose(); // close the modal
    } catch (err) {
      console.error("Error assigning task:", err);
      toast.error(err.message || "Failed to assign task", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Assign Task to {user.username}</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block font-medium">Title</label>
            <input
              type="text"
              name="title"
              value={task.title}
              onChange={handleChange}
              required
              className="w-full border px-2 py-1 rounded"
            />
          </div>

          <div>
            <label className="block font-medium">Description</label>
            <textarea
              name="description"
              value={task.description}
              onChange={handleChange}
              required
              className="w-full border px-2 py-1 rounded"
            ></textarea>
          </div>

          <div className="flex gap-2">
            <div className="flex-1">
              <label className="block font-medium">Status</label>
              <select
                name="status"
                value={task.status}
                onChange={handleChange}
                className="w-full border px-2 py-1 rounded"
              >
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div className="flex-1">
              <label className="block font-medium">Priority</label>
              <select
                name="priority"
                value={task.priority}
                onChange={handleChange}
                className="w-full border px-2 py-1 rounded"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-medium">Due Date</label>
            <input
              type="date"
              name="dueDate"
              value={task.dueDate}
              onChange={handleChange}
              className="w-full border px-2 py-1 rounded"
            />
          </div>

          <div className="flex justify-end gap-2 mt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600"
            >
              Assign
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AssignTaskForm;
