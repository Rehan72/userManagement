import React from "react";
import { toast } from "../lib/utils";
import { useAuthStore } from "../stores";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const { logout, user } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    toast.success('Logged out successfully!');
  };

  return (
    <div className="p-4">
      <h1>Dashboard</h1>
      <p>Welcome, {user?.name || user?.email}!</p>
      <button
        onClick={() => toast.success("This is a success toast!")}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Show Success Toast
      </button>
      <button
        onClick={() => toast.error("This is an error toast!")}
        className="bg-red-500 text-white px-4 py-2 rounded ml-2"
      >
        Show Error Toast
      </button>
      <button
        onClick={handleLogout}
        className="bg-gray-500 text-white px-4 py-2 rounded ml-2"
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
