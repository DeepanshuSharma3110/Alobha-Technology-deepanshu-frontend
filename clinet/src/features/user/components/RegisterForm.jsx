import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { registerUser, checkAvailability } from "../reducer/userAsyncThunk";
import { Link } from "react-router-dom";
import { CheckCircle, XCircle } from "lucide-react"; // icons
import { useNavigate } from "react-router-dom";

const RegisterForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [availability, setAvailability] = useState({
    username: null, // true | false | null
    email: null,
  });

  // 🟢 Handle input typing
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setAvailability((prev) => ({ ...prev, [name]: null })); // reset status
  };

  const handleBlur = async (field) => {
    const value = form[field];
    if (!value) return;

    try {
      const res = await dispatch(checkAvailability({ field, value })).unwrap();
      setAvailability((prev) => ({ ...prev, [field]: res.available }));
    } catch {
      setAvailability((prev) => ({ ...prev, [field]: false }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let tempErrors = {};
    if (!form.username) tempErrors.username = "Username is required";
    if (!form.email) tempErrors.email = "Email is required";
    if (!form.password) tempErrors.password = "Password is required";
    if (form.password !== form.confirmPassword)
      tempErrors.confirmPassword = "Passwords do not match";

    setErrors(tempErrors);
    if (Object.keys(tempErrors).length > 0) return;

    try {
      const response = await dispatch(registerUser(form));
      console.log(response);
      
      if (response?.meta.requestStatus === "fulfilled") {
        toast.success("Account created successfully!");
        navigate("/"); // 👈 redirect to home ("/")
      } else {
        toast.error("Registration failed, please try again");
      }
    } catch (err) {
      toast.error(err?.message || "Registration failed");
    }
  };

  // 🟢 Helper to show icons beside inputs
  const renderAvailabilityIcon = (field) => {
    if (availability[field] === true)
      return (
        <CheckCircle className="text-green-500 w-5 h-5 absolute right-3 top-2.5" />
      );
    if (availability[field] === false)
      return (
        <XCircle className="text-red-500 w-5 h-5 absolute right-3 top-2.5" />
      );
    return null;
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl px-8 pt-8 pb-10 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Create Account
        </h2>

        {/* Username */}
        <div className="mb-5 relative">
          <label className="block text-gray-700 text-sm font-semibold mb-2">
            Username
          </label>
          <div className="relative">
            <input
              type="text"
              name="username"
              placeholder="Enter username"
              value={form.username}
              onChange={handleChange}
              onBlur={() => handleBlur("username")}
              className="border rounded-lg w-full py-2 px-3 pr-10 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {renderAvailabilityIcon("username")}
          </div>
          {errors.username && (
            <p className="text-red-500 text-xs mt-1">{errors.username}</p>
          )}
        </div>

        {/* Email */}
        <div className="mb-5 relative">
          <label className="block text-gray-700 text-sm font-semibold mb-2">
            Email
          </label>
          <div className="relative">
            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={form.email}
              onChange={handleChange}
              onBlur={() => handleBlur("email")}
              className="border rounded-lg w-full py-2 px-3 pr-10 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {renderAvailabilityIcon("email")}
          </div>
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div className="mb-5">
          <label className="block text-gray-700 text-sm font-semibold mb-2">
            Password
          </label>
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={form.password}
            onChange={handleChange}
            className="border rounded-lg w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.password && (
            <p className="text-red-500 text-xs mt-1">{errors.password}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-semibold mb-2">
            Confirm Password
          </label>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm password"
            value={form.confirmPassword}
            onChange={handleChange}
            className="border rounded-lg w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.confirmPassword && (
            <p className="text-red-500 text-xs mt-1">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg w-full shadow-sm transition-all"
        >
          Register
        </button>

        {/* Login Link */}
        <p className="text-center mt-4 text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 hover:underline font-semibold"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default RegisterForm;
