import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react"; // optional icons for hamburger
import { useDispatch } from "react-redux";
import { logout } from "../../features/user/reducer/userAsyncThunk";

const NavBar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  // Read the user object from localStorage
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const username = user?.username || "User";
  const role = user?.role || "user";

  const handleLogout = () => {
    dispatch(logout())
    navigate("/login");
    localStorage.removeItem("token");
    localStorage.removeItem("user"); // remove the whole object
  };

  const toggleMenu = () => setIsOpen(!isOpen);
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Left side - logo or title */}
        <div className="flex items-center space-x-4">
          <span className="font-bold text-lg">Alobha Technology</span>
        </div>

        {/* Hamburger button for mobile */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="focus:outline-none">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center space-x-4">
          <Link
            to="/tasks"
            className={`px-3 py-2 rounded hover:bg-gray-700 transition ${
              isActive("/tasks") ? "bg-gray-700" : ""
            }`}
          >
            Tasks
          </Link>
          {role === "admin" && (
            <Link
              to="/userList"
              className={`px-3 py-2 rounded hover:bg-gray-700 transition ${
                isActive("/users") ? "bg-gray-700" : ""
              }`}
            >
              User List
            </Link>
          )}
          <span className="font-medium">{username}</span>
          <button
            onClick={handleLogout}
            className="bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 px-6 py-4 space-y-2">
          <Link
            to="/tasks"
            className={`block px-3 py-2 rounded hover:bg-gray-700 transition ${
              isActive("/tasks") ? "bg-gray-700" : ""
            }`}
            onClick={() => setIsOpen(false)}
          >
            Tasks
          </Link>
          {role === "admin" && (
            <Link
              to="/users"
              className={`block px-3 py-2 rounded hover:bg-gray-700 transition ${
                isActive("/users") ? "bg-gray-700" : ""
              }`}
              onClick={() => setIsOpen(false)}
            >
              User List
            </Link>
          )}
          <span className="block font-medium">{username}</span>
          <button
            onClick={handleLogout}
            className="w-full text-left bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded transition"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
