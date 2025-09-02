import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";

export default function HostParty() {
  const [file, setFile] = useState(null);
  const [youtubeLink, setYoutubeLink] = useState("");
  const [duration, setDuration] = useState(30);
  const [inviteLink, setInviteLink] = useState("");
  const navigate = useNavigate();

  const createParty = async () => {
    try {
      if (!file && !youtubeLink.trim()) {
        return alert("Please upload a video or provide a YouTube link.");
      }

      if (duration <= 0) {
        return alert("Duration must be greater than 0 minutes.");
      }

      const token = localStorage.getItem("token");
      const formData = new FormData();
      if (file) formData.append("video", file);
      if (youtubeLink.trim()) formData.append("youtubeLink", youtubeLink.trim());
      formData.append("duration", duration);

      const { data } = await api.post("/party/create", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setInviteLink(`http://localhost:3000${data.inviteLink}`);
    } catch (err) {
      alert("Error creating party");
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white flex flex-col items-center p-6">
      {/* Back button */}
      <button
        onClick={() => navigate("/dashboard")}
        className="absolute top-4 left-4 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm font-semibold transition-colors"
      >
        ⬅ Back to Dashboard
      </button>

      {/* Main content */}
      <div className="w-full max-w-lg bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-xl p-8 mt-12">
        <h1 className="text-3xl font-bold mb-6 text-center">
          🎬 Host a Watch Party
        </h1>

        {/* File upload */}
        <label className="block mb-3">
          <span className="text-sm font-medium">Upload Video (mp4)</span>
          <input
            type="file"
            accept="video/mp4"
            onChange={(e) => setFile(e.target.files[0])}
            className="mt-2 block w-full text-sm text-gray-300 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer"
          />
        </label>

        {/* YouTube Link */}
        <input
          type="text"
          placeholder="YouTube Link (optional)"
          value={youtubeLink}
          onChange={(e) => setYoutubeLink(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg bg-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Duration */}
        <input
          type="number"
          placeholder="Duration (minutes)"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          className="w-full p-3 mb-6 rounded-lg bg-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Create button */}
        <button
          onClick={createParty}
          className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 font-semibold transition-colors"
        >
          🚀 Create Party
        </button>

        {/* Invite link */}
        {inviteLink && (
          <div className="mt-6 p-4 bg-gray-900 border border-gray-700 rounded-lg text-center">
            <p className="text-sm text-gray-400 mb-2">Share this link:</p>
            <a
              href={inviteLink}
              target="_blank"
              rel="noopener noreferrer"
              className="break-words text-blue-400 hover:text-blue-300 underline font-mono"
            >
              {inviteLink}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
