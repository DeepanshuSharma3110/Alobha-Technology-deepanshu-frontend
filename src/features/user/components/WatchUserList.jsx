import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllUserInfo } from "../reducer/userAsyncThunk";
import AssignTaskForm from "../../../components/layout/AssignTaskForm";
import AddPermissionForm from "../../../components/layout/AddPermissionForm";
import UserTasksModal from "../../../components/layout/UserTasksModal";

const WatchUserList = () => {
  const dispatch = useDispatch();
  const { allUsers, allUsersLoading, allUsersError } = useSelector(
    (state) => state.user
  );

  const [selectedUser, setSelectedUser] = useState(null);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [showPermissionForm, setShowPermissionForm] = useState(false);
  const [showTasksModal, setShowTasksModal] = useState(false);

  useEffect(() => {
    dispatch(getAllUserInfo());
  }, [dispatch]);

  const handleAssignTask = (user) => {
    setSelectedUser(user);
    setShowTaskForm(true);
  };

  const handleAddPermission = (user) => {
    setSelectedUser(user);
    setShowPermissionForm(true);
  };

  const handleAddRole = (userId) => {
    console.log("Add role for user:", userId);
  };

  const handleShowTasks = (user) => {
    setSelectedUser(user);
    setShowTasksModal(true);
  };

  const submitTask = (taskData) => {
    console.log("Submit task:", taskData);
    // Call API to save task
  };

  const submitPermission = (userId, perms) => {
    console.log("Update permissions:", userId, perms);
    // Call API to update permission
  };

  if (allUsersLoading)
    return <p className="text-center mt-10">Loading users...</p>;
  if (allUsersError)
    return (
      <p className="text-center mt-10 text-red-500">
        {allUsersError.message || allUsersError}
      </p>
    );

  return (
    <div className="max-w-5xl mx-auto mt-10 p-4">
      <h2 className="text-2xl font-bold mb-4 text-center md:text-left">
        User List
      </h2>

      {/* Table for medium+ screens */}
      <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full table-auto border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="border border-gray-300 px-4 py-2">Username</th>
              <th className="border border-gray-300 px-4 py-2">Email</th>
              <th className="border border-gray-300 px-4 py-2">Role</th>
              <th className="border border-gray-300 px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {allUsers.data?.map((user) => (
              <tr key={user._id} className="hover:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">
                  {user.username}
                </td>
                <td className="border border-gray-300 px-4 py-2">{user.email}</td>
                <td className="border border-gray-300 px-4 py-2">{user.role}</td>
                <td className="border border-gray-300 px-4 py-2 flex flex-row gap-2 flex-wrap">
                  <button
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 text-sm"
                    onClick={() => handleAddPermission(user)}
                  >
                    Add Permission
                  </button>
                  <button
                    className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 text-sm"
                    onClick={() => handleAddRole(user._id)}
                  >
                    Add Role
                  </button>
                  <button
                    className="bg-purple-500 text-white px-3 py-1 rounded hover:bg-purple-600 text-sm"
                    onClick={() => handleAssignTask(user)}
                  >
                    Assign Task
                  </button>
                  <button
                    className="bg-indigo-500 text-white px-3 py-1 rounded hover:bg-indigo-600 text-sm"
                    onClick={() => handleShowTasks(user)}
                  >
                    Show Tasks
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Card layout for small screens */}
      <div className="md:hidden space-y-4">
        {allUsers.data?.map((user) => (
          <div
            key={user._id}
            className="border border-gray-300 rounded p-4 shadow-sm bg-white"
          >
            <p>
              <span className="font-semibold">Username: </span>
              {user.username}
            </p>
            <p>
              <span className="font-semibold">Email: </span>
              {user.email}
            </p>
            <p>
              <span className="font-semibold">Role: </span>
              {user.role}
            </p>
            <div className="flex flex-col sm:flex-row gap-2 mt-2">
              <button
                className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 text-sm"
                onClick={() => handleAddPermission(user)}
              >
                Add Permission
              </button>
              <button
                className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 text-sm"
                onClick={() => handleAddRole(user._id)}
              >
                Add Role
              </button>
              <button
                className="bg-purple-500 text-white px-3 py-1 rounded hover:bg-purple-600 text-sm"
                onClick={() => handleAssignTask(user)}
              >
                Assign Task
              </button>
              <button
                className="bg-indigo-500 text-white px-3 py-1 rounded hover:bg-indigo-600 text-sm"
                onClick={() => handleShowTasks(user)}
              >
                Show Tasks
              </button>
            </div>
          </div>
        ))}
      </div>

      {allUsers.data?.length === 0 && (
        <p className="text-center mt-4 text-gray-500">No users found.</p>
      )}

      {/* Modals */}
      {showTaskForm && selectedUser && (
        <AssignTaskForm
          user={selectedUser}
          onClose={() => setShowTaskForm(false)}
          onSubmit={submitTask}
        />
      )}
      {showPermissionForm && selectedUser && (
        <AddPermissionForm
          user={selectedUser}
          existingPermissions={selectedUser.permissions}
          onClose={() => setShowPermissionForm(false)}
          onSubmit={submitPermission}
        />
      )}
      {showTasksModal && selectedUser && (
        <UserTasksModal
          user={selectedUser}
          onClose={() => setShowTasksModal(false)}
        />
      )}
    </div>
  );
};

export default WatchUserList;
