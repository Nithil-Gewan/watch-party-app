import React from "react";
import { useNavigate } from "react-router-dom";

export default function PartyExpired() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white">
      <div className="bg-gray-800 p-8 rounded-lg shadow-lg text-center">
        <h1 className="text-3xl font-bold mb-4">⚠️ Watch Party Expired</h1>
        <p className="mb-6 text-gray-300">
          This watch party has ended or is no longer available.
        </p>
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow-md"
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
}
