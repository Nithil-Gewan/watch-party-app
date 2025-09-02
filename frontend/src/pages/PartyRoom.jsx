import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import api from "../utils/api";
import VideoPlayer from "../components/VideoPlayer";
import ChatBox from "../components/ChatBox";

const socket = io("http://localhost:5000");

export default function PartyRoom() {
  const { token } = useParams();
  const [party, setParty] = useState(null);
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  useEffect(() => {
    const joinParty = async () => {
      try {
        const res = await api.get(`/party/join/${token}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setParty(res.data);
        socket.emit("joinParty", { partyId: res.data._id, userId: user.id });
      } catch {
        navigate("/party-expired"); // 👈 redirect to expired page
      }
    };
    joinParty();
  }, [token, user.id, navigate]);

  if (!party) return <div className="text-white p-6">Loading...</div>;

  return (
    <div className="flex h-screen bg-gray-900 text-white relative">
      {/* Back Button */}
      <button
        onClick={() => navigate("/dashboard")}
        className="absolute top-4 left-4 hover:bg-gray-700 text-white px-5 py-2 rounded-lg shadow-md"
      >
        ←
      </button>

      {/* Video Section */}
      <div className="flex-1 p-4">
        <VideoPlayer party={party} socket={socket} />
      </div>

      {/* Chat Section */}
      <div className="w-1/3 border-l border-gray-700">
        <ChatBox party={party} socket={socket} />
      </div>
    </div>
  );
}
