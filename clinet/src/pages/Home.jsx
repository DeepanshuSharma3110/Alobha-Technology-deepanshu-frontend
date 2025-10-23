import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUserInfo } from "../features/user/reducer/userAsyncThunk";

export default function Home() {
  const dispatch = useDispatch();
  const [user, setUser] = useState(null);

  // Optional: read user from Redux state directly
  const reduxUser = useSelector((state) => state.user.user);

  useEffect(() => {
    const fetchUser = async () => {
      console.log("Fetching user info...");

      try {
        // Dispatch the thunk
        const action = await dispatch(getUserInfo());
        console.log(action, "resultAction from thunk");

        // Check if fulfilled
        if (getUserInfo.fulfilled.match(action)) {
          const userData = action.payload.user; // unwrap nested user
          console.log("User data:", userData);

          setUser(userData);

          // store in localStorage for persistence
          localStorage.setItem("user", JSON.stringify(userData));
        } else {
          console.error("Thunk not fulfilled:", action.payload);
        }
      } catch (err) {
        console.error("Error fetching user info:", err);
      }
    };

    fetchUser();
  }, [dispatch]);

  return (
    <div className="text-center mt-10">
      <h1 className="text-2xl font-bold">Welcome Home!</h1>
      {user ? (
        <p className="mt-2 text-lg">Hello, {user.username}!</p>
      ) : (
        <p className="mt-2 text-gray-500">Loading user info...</p>
      )}
    </div>
  );
}
