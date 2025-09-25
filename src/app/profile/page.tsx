"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/app/components/Navbar";
import Sidebar from "@/app/components/Sidebar";

const ProfilePage: React.FC = () => {
  const router = useRouter();

  // Always declare hooks first
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("ShadowSlayer");
  const [email, setEmail] = useState("shadow@example.com");
  const [bio, setBio] = useState("Pro gamer and streamer.");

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

  if (!isAuthenticated) return null; // okay to return after hooks

  const handleSave = () => {
    alert("Profile saved successfully!");
  };

  return (
    <div className="flex min-h-screen bg-[#0B0F19] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-8 space-y-8 overflow-y-auto">
          <h1 className="text-3xl font-bold">Player Profile</h1>

          <div className="bg-[#1a2130] p-6 rounded-2xl shadow-lg max-w-2xl">
            <div className="flex flex-col items-center mb-6">
              <img
                src="/images/22.jpg"
                alt="Profile"
                className="w-24 h-24 rounded-full border-2 border-green-400"
              />
              <h2 className="text-xl font-semibold mt-2">{username}</h2>
              <p className="text-gray-400">{email}</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-1">Username</label>
                <input
                  type="text"
                  className="w-full bg-[#0A2A2A] rounded px-3 py-2 text-white outline-none"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-1">Email</label>
                <input
                  type="email"
                  className="w-full bg-[#0A2A2A] rounded px-3 py-2 text-white outline-none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-1">Bio</label>
                <textarea
                  className="w-full bg-[#0A2A2A] rounded px-3 py-2 text-white outline-none"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                />
              </div>

              <button
                onClick={handleSave}
                className="bg-green-500 px-4 py-2 rounded hover:bg-green-600"
              >
                Save Profile
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ProfilePage;
