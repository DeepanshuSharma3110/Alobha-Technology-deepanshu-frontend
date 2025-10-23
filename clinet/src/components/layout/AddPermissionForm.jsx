
// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { toast } from "react-toastify";
// import {
//   fetchUserPermission,
//   updateUserPermission,
// } from "../../features/permission/reducer/slice";

// const AddPermissionForm = ({ user, onClose }) => {
//   const dispatch = useDispatch();
//   const { permission, loading } = useSelector((state) => state.permissions);
//     console.log(permission,"permission");
    
//   const [permissions, setPermissions] = useState({
//     add: false,
//     edit: false,
//     delete: false,
//     view: false,
//     list: false,
//   });

//   // Fetch existing permissions when modal opens
//   useEffect(() => {
//     if (user?._id) {
//       dispatch(fetchUserPermission(user._id))
//         .unwrap()
//         .catch((err) => console.error("Failed to fetch permission:", err));
//     }
//   }, [user, dispatch]);

//   // Load permissions once fetched
//   useEffect(() => {
//     if (permission) setPermissions(permission);
//   }, [permission]);

//   const handleChange = (e) => {
//     const { name, checked } = e.target;
//     setPermissions((prev) => ({ ...prev, [name]: checked }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       // Update permission
//       await dispatch(updateUserPermission({ userId: user._id, permissions })).unwrap();
//       toast.success("Permissions updated successfully!");

//       // Fetch latest permission to refresh UI
//       await dispatch(fetchUserPermission(user._id)).unwrap();
//     } catch (err) {
//       console.error("Failed to update permissions:", err);
//       toast.error("Failed to update permissions");
//     }
//   };

//   const isDisabled = loading;

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//       <div className="bg-white rounded-lg p-6 w-full max-w-md">
//         <h2 className="text-xl font-bold mb-4">
//           {loading ? "Loading..." : `Set Permissions for ${user.username}`}
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-3">
//           {["add", "edit", "delete", "view", "list"].map((perm) => (
//             <div key={perm} className="flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name={perm}
//                 checked={permissions[perm]}
//                 onChange={handleChange}
//                 id={perm}
//                 disabled={isDisabled}
//               />
//               <label htmlFor={perm} className="capitalize">
//                 {perm}
//               </label>
//             </div>
//           ))}

//           <div className="flex justify-end gap-2 mt-3">
//             <button
//               type="button"
//               onClick={onClose}
//               className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
//               disabled={isDisabled}
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               disabled={isDisabled}
//               className="px-4 py-2 rounded bg-green-500 text-white hover:bg-green-600"
//             >
//               Save
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default AddPermissionForm;
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  fetchUserPermission,
  updateUserPermission,
} from "../../features/permission/reducer/slice";

const AddPermissionForm = ({ user, onClose }) => {
  const dispatch = useDispatch();
  const { permission, loading } = useSelector((state) => state.permissions);
  console.log("Fetched permission:", permission);

  const [permissions, setPermissions] = useState({
    add: false,
    edit: false,
    delete: false,
    view: false,
    list: false,
  });

  // Fetch existing permissions when modal opens
  useEffect(() => {
    if (user?._id) {
      dispatch(fetchUserPermission(user._id))
        .unwrap()
        .catch((err) => console.error("Failed to fetch permission:", err));
    }
  }, [user, dispatch]);

  // Load permissions once fetched
  useEffect(() => {
    if (permission && permission.permission) {
      setPermissions(permission.permission);
    }
  }, [permission]);

  const handleChange = (e) => {
    const { name, checked } = e.target;
    setPermissions((prev) => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Update permission
      await dispatch(
        updateUserPermission({ userId: user._id, permissions })
      ).unwrap();
      toast.success("Permissions updated successfully!");

      // Fetch latest permission to refresh UI
      await dispatch(fetchUserPermission(user._id)).unwrap();
    } catch (err) {
      console.error("Failed to update permissions:", err);
      toast.error("Failed to update permissions");
    }
  };

  const isDisabled = loading;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">
          {loading ? "Loading..." : `Set Permissions for ${user.username}`}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          {["add", "edit", "delete", "view", "list"].map((perm) => (
            <div key={perm} className="flex items-center gap-2">
              <input
                type="checkbox"
                name={perm}
                checked={permissions[perm]}
                onChange={handleChange}
                id={perm}
                disabled={isDisabled}
              />
              <label htmlFor={perm} className="capitalize">
                {perm}
              </label>
            </div>
          ))}

          <div className="flex justify-end gap-2 mt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
              disabled={isDisabled}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isDisabled}
              className="px-4 py-2 rounded bg-green-500 text-white hover:bg-green-600"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPermissionForm;
