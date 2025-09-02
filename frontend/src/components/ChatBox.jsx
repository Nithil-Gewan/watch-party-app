import React, { useEffect, useState } from "react";
import api from "../utils/api";

export default function ChatBox({ party, socket }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchMessages = async () => {
      const token = localStorage.getItem("token");
      const { data } = await api.get(`/chat/${party._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessages(data);
    };
    fetchMessages();

    socket.on("newMessage", ({ chat }) => {
      setMessages((prev) => [...prev, chat]);
    });

    socket.on("partyEnded", () => {
      alert("Party has ended");
      window.location.href = "/dashboard";
    });

    return () => {
      socket.off("newMessage");
      socket.off("partyEnded");
    };
  }, [party._id, socket]);

  const sendMessage = () => {
    if (!input.trim()) return;
    socket.emit("sendMessage", {
      partyId: party._id,
      userId: user.id,
      username: user.username, // ensure backend broadcasts this
      message: input,
    });
    setInput("");
  };

  return (
    <div className="flex flex-col h-full bg-gray-800">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, i) => {
          const isMe = msg.user._id === user.id || msg.userId === user.id; // handle both API + socket
          return (
            <div
              key={i}
              className={`flex flex-col max-w-xs ${
                isMe ? "ml-auto items-end" : "mr-auto items-start"
              }`}
            >
              {/* Username only for received messages */}
              {!isMe && (
                <span className="text-xs text-gray-300 mb-1">
                  {msg.user?.username || msg.username}
                </span>
              )}

              {/* Message bubble */}
              <div
                className={`px-3 py-2 rounded-lg text-white ${
                  isMe ? "bg-blue-600" : "bg-green-600"
                }`}
              >
                {msg.message}
              </div>
            </div>
          );
        })}
      </div>

      {/* Input */}
      <div className="p-3 border-t border-gray-700 flex">
        <input
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          className="flex-1 p-2 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={sendMessage}
          className="ml-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white"
        >
          Send
        </button>
      </div>
    </div>
  );
}
