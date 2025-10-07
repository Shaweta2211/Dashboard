"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

interface Player {
  id: number;
  name: string;
  username: string;
  email: string;
  avatar: string;
  level: number;
  gamesPlayed: number;
  wins: number;
  losses: number;
  achievements: string[];
}

export default function PlayerProfilePage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [player] = useState<Player>({
    id: 1,
    name: "John Doe",
    username: "johndoe123",
    email: "johndoe@example.com",
    avatar: "/images/22.jpg",
    level: 12,
    gamesPlayed: 120,
    wins: 80,
    losses: 40,
    achievements: ["Top Scorer", "MVP 2025", "Unstoppable Streak"],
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

  if (!isAuthenticated) {
    return (
      <div className="flex justify-center items-center h-screen text-green-300">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#0B0F19] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />

        <div className="flex-1 p-8 overflow-y-auto">
          <h1 className="text-2xl font-bold text-green-400 mb-6">Player Profile</h1>

          {/* Profile Card */}
          <div className="bg-[#061E1E] p-6 rounded-2xl mb-8 border border-green-700 shadow-md flex items-center gap-6">
            <Image
              src={player.avatar}
              alt="Avatar"
              width={96}
              height={96}
              className="rounded-full border-2 border-green-500"
            />
            <div>
              <h2 className="text-xl font-bold text-green-300">{player.name}</h2>
              <p className="text-green-100">@{player.username}</p>
              <p className="text-green-100">{player.email}</p>
              <p className="text-green-400 mt-2">Level: {player.level}</p>
            </div>
          </div>

          {/* Stats Card */}
          <div className="bg-[#061E1E] p-6 rounded-2xl mb-8 border border-green-700 shadow-md grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#0B2828] p-4 rounded-xl text-center border border-green-600">
              <p className="text-green-300 font-semibold">Games Played</p>
              <p className="text-2xl font-bold text-white">{player.gamesPlayed}</p>
            </div>
            <div className="bg-[#0B2828] p-4 rounded-xl text-center border border-green-600">
              <p className="text-green-300 font-semibold">Wins</p>
              <p className="text-2xl font-bold text-white">{player.wins}</p>
            </div>
            <div className="bg-[#0B2828] p-4 rounded-xl text-center border border-green-600">
              <p className="text-green-300 font-semibold">Losses</p>
              <p className="text-2xl font-bold text-white">{player.losses}</p>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-[#061E1E] p-6 rounded-2xl border border-green-700 shadow-md">
            <h2 className="text-lg font-semibold text-green-300 mb-4">Achievements</h2>
            {player.achievements.length === 0 ? (
              <p className="text-green-300">No achievements yet.</p>
            ) : (
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {player.achievements.map((ach, i) => (
                  <li
                    key={i}
                    className="bg-[#0B2828] p-3 rounded-xl border border-green-600 text-center"
                  >
                    {ach}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
