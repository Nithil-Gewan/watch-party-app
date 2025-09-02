import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Dashboard from "./pages/Dashboard";
import HostParty from "./pages/HostParty";
import PartyRoom from "./pages/PartyRoom";
import PartyExpired from "./pages/PartyExpired";

export default function App() {
  const isAuth = !!localStorage.getItem("token");
  console.log("Auth status:", isAuth);
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to={isAuth ? "/dashboard" : "/login"} />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={isAuth ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/host" element={isAuth ? <HostParty /> : <Navigate to="/login" />} />
        <Route path="/party/:token" element={isAuth ? <PartyRoom /> : <Navigate to="/login" />} />
        <Route path="/party-expired" element={<PartyExpired />} />
      </Routes>
    </Router>
  );
}
