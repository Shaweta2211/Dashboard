"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/app/components/Navbar";
import Sidebar from "@/app/components/Sidebar";

const SettingsPage: React.FC = () => {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const cookies = document.cookie.split("; ").reduce<Record<string, string>>(
      (acc, current) => {
        const [name, value] = current.split("=");
        acc[name] = value;
        return acc;
      },
      {}
    );

    if (!cookies.authToken) {
      router.push("/login");
    } else {
      setIsAuthenticated(true);
       router.push("/settings");
    }
  }, [router]);

  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState("English");

  const handleSaveSettings = () => {
    alert("Settings saved successfully!");
    // Add API call or localStorage saving here
  };

  // ✅ Block UI until authentication check finishes
  if (!isAuthenticated) return null;

  return (
    <div className="flex min-h-screen bg-[#0B0F19] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-8 space-y-8 overflow-y-auto">
          <h1 className="text-3xl font-bold">Settings</h1>

          <div className="bg-[#1a2130] p-6 rounded-2xl shadow-lg max-w-2xl space-y-4">
            {/* Dark Mode */}
            <div className="flex items-center justify-between">
              <span>Dark Mode</span>
              <input
                type="checkbox"
                checked={darkMode}
                onChange={() => setDarkMode(!darkMode)}
                className="w-5 h-5 accent-green-400"
              />
            </div>

            {/* Notifications */}
            <div className="flex items-center justify-between">
              <span>Notifications</span>
              <input
                type="checkbox"
                checked={notifications}
                onChange={() => setNotifications(!notifications)}
                className="w-5 h-5 accent-green-400"
              />
            </div>

            {/* Language */}
            <div>
              <label className="block mb-1">Language</label>
              <select
                className="w-full bg-[#0A2A2A] px-3 py-2 rounded text-white outline-none"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="English">English</option>
                <option value="Japanese">Japanese</option>
                <option value="Spanish">Spanish</option>
                <option value="French">French</option>
              </select>
            </div>

            <button
              onClick={handleSaveSettings}
              className="bg-green-500 px-4 py-2 rounded hover:bg-green-600"
            >
              Save Settings
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SettingsPage;
