
import React, { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import api from "../api/reactClinet"; // your Axios instance

// 🔒 Protected Route (accessible only if user is logged in)
export const ProtectedRoute = () => {
  const [loading, setLoading] = useState(true);
  const [isValid, setIsValid] = useState(false);

  const checkLogin = async () => {

    try {
      const res = await api.get("/user/checkLogin");

      console.log("🔒 ProtectedRoute: Response from backend:", res);
      setIsValid(res.data.valid); // ✅ use res.data.valid
      console.log("🔒 ProtectedRoute: isValid set to", res.data.valid);
    } catch (err) {
      console.error("🔒 ProtectedRoute: Error checking login", err);
      setIsValid(false);
    } finally {
      setLoading(false);
      console.log("🔒 ProtectedRoute: Loading finished");
    }
  };

  useEffect(() => {
    checkLogin();
  }, []);

  if (loading) {
    console.log("🔒 ProtectedRoute: Still loading...");
    return <div className="text-center mt-20">Checking authentication...</div>;
  }

  console.log("🔒 ProtectedRoute: Final isValid =", isValid);
  return isValid ? <Outlet /> : <Navigate to="/login" replace />;
};

// 🔓 Public Route (redirects to home if user is logged in)
export const AuthRedirect = () => {
  const [loading, setLoading] = useState(true);
  const [isValid, setIsValid] = useState(false);

  const checkLogin = async () => {
    console.log("🔓 AuthRedirect: Checking login status...");
    try {
     const res = await api.get("/user/checkLogin");
      console.log("🔓 AuthRedirect: Response from backend:", res);
      setIsValid(res.data.valid); // ✅ use res.data.valid
      console.log("🔓 AuthRedirect: isValid set to", res.data.valid);
    } catch (err) {
      console.error("🔓 AuthRedirect: Error checking login", err);
      setIsValid(false);
    } finally {
      setLoading(false);
      console.log("🔓 AuthRedirect: Loading finished");
    }
  };

  useEffect(() => {
    checkLogin();
  }, []);

  if (loading) {
    console.log("🔓 AuthRedirect: Still loading...");
    return <div className="text-center mt-20">Checking authentication...</div>;
  }

  console.log("🔓 AuthRedirect: Final isValid =", isValid);
  return isValid ? <Navigate to="/" replace /> : <Outlet />;
};
