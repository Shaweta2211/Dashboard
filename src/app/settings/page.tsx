"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function SettingsPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // User Settings State
  const [username, setUsername] = useState("John Doe");
  const [email, setEmail] = useState("johndoe@example.com");
  const [password, setPassword] = useState("");
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
  });

  // Authentication check
  useEffect(() => {
    const cookies = document.cookie.split(";").reduce((acc, current) => {
      const [name, value] = current.split("=");
      acc[name.trim()] = value;
      return acc;
    }, {} as Record<string, string>);

    if (!cookies.authToken) {
      router.push("/login");
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  if (!isAuthenticated) return null;

  // Handlers
  const handleSave = () => {
    alert("Settings saved successfully!");
  };

  const toggleNotification = (type: keyof typeof notifications) => {
    setNotifications((prev) => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  return (
    <div className="flex min-h-screen bg-[#0B0F19] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />

        <div className="flex-1 p-8 overflow-y-auto">
          <h1 className="text-2xl font-bold text-green-400 mb-6">Settings</h1>

          {/* Profile Settings */}
          <div className="bg-[#061E1E] p-6 rounded-2xl mb-8 border border-green-700 shadow-md">
            <h2 className="text-lg font-semibold text-green-300 mb-4">Profile</h2>
            <div className="flex flex-col gap-4">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                className="px-4 py-2 rounded-lg bg-[#0A2A2A] border border-green-600 focus:outline-none focus:border-green-400 text-white"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="px-4 py-2 rounded-lg bg-[#0A2A2A] border border-green-600 focus:outline-none focus:border-green-400 text-white"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="New Password"
                className="px-4 py-2 rounded-lg bg-[#0A2A2A] border border-green-600 focus:outline-none focus:border-green-400 text-white"
              />
            </div>
          </div>

          {/* Account Preferences */}
          <div className="bg-[#061E1E] p-6 rounded-2xl mb-8 border border-green-700 shadow-md">
            <h2 className="text-lg font-semibold text-green-300 mb-4">Notifications</h2>
            <div className="flex flex-col gap-4">
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={notifications.email}
                  onChange={() => toggleNotification("email")}
                  className="w-5 h-5 text-green-500 bg-[#0A2A2A] border border-green-600 rounded focus:ring-0"
                />
                <span>Email Notifications</span>
              </label>
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={notifications.sms}
                  onChange={() => toggleNotification("sms")}
                  className="w-5 h-5 text-green-500 bg-[#0A2A2A] border border-green-600 rounded focus:ring-0"
                />
                <span>SMS Notifications</span>
              </label>
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={notifications.push}
                  onChange={() => toggleNotification("push")}
                  className="w-5 h-5 text-green-500 bg-[#0A2A2A] border border-green-600 rounded focus:ring-0"
                />
                <span>Push Notifications</span>
              </label>
            </div>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            className="bg-green-700 hover:bg-green-800 px-6 py-2 rounded-lg font-semibold transition"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
