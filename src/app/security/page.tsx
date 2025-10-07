"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

interface Session {
  id: number;
  device: string;
  location: string;
  ip: string;
  lastActive: string;
}

export default function SecurityPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [twoFAEnabled, setTwoFAEnabled] = useState(false);

  const [sessions] = useState<Session[]>([
    {
      id: 1,
      device: "Chrome on Windows",
      location: "New York, USA",
      ip: "192.168.1.1",
      lastActive: "Today, 10:30 AM",
    },
    {
      id: 2,
      device: "Firefox on Mac",
      location: "San Francisco, USA",
      ip: "192.168.1.2",
      lastActive: "Yesterday, 04:15 PM",
    },
  ]);

  // Authentication check
  useEffect(() => {
    const cookies = document.cookie.split("; ").reduce((acc, current) => {
      const [name, value] = current.split("=");
      acc[name] = value;
      return acc;
    }, {} as Record<string, string>);

    if (!cookies.authToken) {
      router.push("/login");
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  if (!isAuthenticated) {
    return (
      <div className="flex justify-center items-center h-screen text-green-300">
        Loading...
      </div>
    );
  }

  const changePassword = () => {
    if (!currentPassword || !newPassword || !confirmPassword)
      return alert("All fields are required");
    if (newPassword !== confirmPassword) return alert("Passwords do not match");

    alert("Password changed successfully!");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const toggleTwoFA = () => setTwoFAEnabled(!twoFAEnabled);

  return (
    <div className="flex min-h-screen bg-[#0B0F19] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />

        <div className="flex-1 p-8 overflow-y-auto">
          <h1 className="text-2xl font-bold text-green-400 mb-6">Security Settings</h1>

          {/* Change Password */}
          <div className="bg-[#061E1E] p-6 rounded-2xl mb-8 border border-green-700 shadow-md">
            <h2 className="text-lg font-semibold text-green-300 mb-4">Change Password</h2>
            <div className="flex flex-col gap-4">
              <input
                type="password"
                placeholder="Current Password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="px-4 py-2 rounded-lg bg-[#0A2A2A] border border-green-600 focus:outline-none focus:border-green-400 text-white"
              />
              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="px-4 py-2 rounded-lg bg-[#0A2A2A] border border-green-600 focus:outline-none focus:border-green-400 text-white"
              />
              <input
                type="password"
                placeholder="Confirm New Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="px-4 py-2 rounded-lg bg-[#0A2A2A] border border-green-600 focus:outline-none focus:border-green-400 text-white"
              />
              <button
                onClick={changePassword}
                className="bg-green-700 hover:bg-green-800 px-4 py-2 rounded-lg font-semibold"
              >
                Update Password
              </button>
            </div>
          </div>

          {/* Two-Factor Authentication */}
          <div className="bg-[#061E1E] p-6 rounded-2xl mb-8 border border-green-700 shadow-md flex justify-between items-center">
            <div>
              <h2 className="text-lg font-semibold text-green-300 mb-1">Two-Factor Authentication</h2>
              <p className="text-green-100 text-sm">Enhance account security by enabling 2FA.</p>
            </div>
            <button
              onClick={toggleTwoFA}
              className={`px-4 py-2 rounded-lg font-semibold ${
                twoFAEnabled ? "bg-green-600 hover:bg-green-500" : "bg-gray-600 hover:bg-gray-500"
              }`}
            >
              {twoFAEnabled ? "Enabled" : "Enable"}
            </button>
          </div>

          {/* Recent Sessions / Login Activity */}
          <div className="bg-[#061E1E] p-6 rounded-2xl border border-green-700 shadow-md">
            <h2 className="text-lg font-semibold text-green-300 mb-4">Recent Login Activity</h2>
            <ul className="space-y-4">
              {sessions.map((s) => (
                <li
                  key={s.id}
                  className="p-4 bg-[#0B2828] rounded-xl border border-green-600 flex justify-between items-center"
                >
                  <div>
                    <h3 className="font-semibold text-green-300">{s.device}</h3>
                    <p className="text-green-100 text-sm">{s.location} | IP: {s.ip}</p>
                    <span className="text-xs text-green-500 mt-1 block">{s.lastActive}</span>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-500">
                    {s.id === 1 ? "Current" : "Past"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
