import React, { useState } from "react";

export default function AuthForm({ onSubmit, buttonText }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ username, password });
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-gray-800 rounded-xl shadow-md">
      <h2 className="text-2xl mb-4">{buttonText}</h2>
      <input
        type="text"
        placeholder="Username"
        className="p-2 mb-2 w-full text-black"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        className="p-2 mb-2 w-full text-black"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button className="bg-blue-600 px-4 py-2 rounded w-full">{buttonText}</button>
    </form>
  );
}
