import { Routes, Route, Outlet } from "react-router-dom"; // ✅ import Outlet
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Route guards
import { ProtectedRoute, AuthRedirect } from "./utils/RouteGuards";
import NavBar from "./components/layout/NavBar";
import WatchUserList from "./features/user/components/WatchUserList";
import MyTasksPage from "./components/layout/MyTasksPage";

// Layout for protected pages
const ProtectedLayout = () => {
  return (
    <>
      <NavBar />
      <div className="p-4">
        <Outlet /> {/* Nested route renders here */}
      </div>
    </>
  );
};

function App() {
  return (
    <>
      <Routes>
        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<ProtectedLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/userList" element={<WatchUserList />} />
            <Route path="/tasks" element={<MyTasksPage />} />
            {/* Add more protected pages here */}
          </Route>
        </Route>

        {/* Public Routes */}
        <Route element={<AuthRedirect />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
      />
    </>
  );
}

export default App;
