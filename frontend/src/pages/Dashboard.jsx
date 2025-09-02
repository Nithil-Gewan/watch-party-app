import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();
  const [inviteLink, setInviteLink] = useState("");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const joinParty = () => {
  if (!inviteLink.trim()) return alert("Please enter an invite link");

  try {
    // If it's a full URL, extract the pathname
    const url = new URL(inviteLink);
    navigate(url.pathname);
  } catch {
    // If it's already a relative path, just navigate directly
    navigate(inviteLink);
  }
};


  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-6 flex flex-col items-center">
      {/* Logout button top-right */}
      <button
        onClick={logout}
        className="absolute top-4 right-4 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm font-semibold transition-colors"
      >
        Logout
      </button>

      {/* Welcome Section */}
      <h1 className="text-4xl font-bold mb-10 mt-10 text-center">
        Welcome, <span className="text-blue-400">{user?.username}</span> 🎉
      </h1>

      {/* Actions */}
      <div className="w-full max-w-md space-y-6">
        {/* Host Party */}
        <Link
          to="/host"
          className="block w-full text-center py-3 rounded-lg bg-blue-600 hover:bg-blue-700 font-semibold transition-colors"
        >
          🎬 Host Watch Party
        </Link>

        {/* Join Party */}
        <div className="flex space-x-2">
          <input
            type="text"
            placeholder="Paste invite link here..."
            value={inviteLink}
            onChange={(e) => setInviteLink(e.target.value)}
            className="flex-1 p-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={joinParty}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg font-semibold transition-colors"
          >
            Join
          </button>
        </div>
      </div>
    </div>
  );
}
