"use client";

import Navbar from "@/app/components/Navbar";
import Sidebar from "@/app/components/Sidebar";
import Image from "next/image";
import React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// ----- Type Definitions -----
interface Achievement {
  title: string;
  date: string;
}

interface Match {
  id: number;
  opponent: string;
  result: "Win" | "Loss";
  score: number;
}

interface Player {
  name: string;
  rank: number;
  score: number;
  level: number;
  country: string;
  avatar: string;
  achievements: Achievement[];
  recentMatches: Match[];
}

// ----- Sample Player Data -----
const player: Player = {
  name: "ShadowSlayer",
  rank: 1,
  score: 4520,
  level: 35,
  country: "US",
  avatar: "/images/22.jpg",
  achievements: [
    { title: "First Blood", date: "2025-01-12" },
    { title: "MVP", date: "2025-02-20" },
    { title: "Sharp Shooter", date: "2025-03-05" },
  ],
  recentMatches: [
    { id: 1, opponent: "PixelNinja", result: "Win", score: 420 },
    { id: 2, opponent: "DragonHeart", result: "Loss", score: 390 },
    { id: 3, opponent: "NovaStrike", result: "Win", score: 450 },
  ],
};

const PlayerProfilePage: React.FC = () => {
  const router = useRouter();
      const [isAuthenticated, setIsAuthenticated] = useState(false);
    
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
          router.push("/playerprofile");
        }
      }, [router]);
    
      if (!isAuthenticated) return null;

  return (
    <div className="flex min-h-screen bg-[#0B0F19] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="flex-1 p-8 space-y-8 overflow-y-auto">
          {/* Player Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-4">
              <Image
                src={player.avatar}
                alt={player.name}
                width={96}
                height={96}
                className="rounded-full border-4 border-purple-500"
              />
              <div>
                <h1 className="text-3xl font-bold">{player.name}</h1>
                <p className="text-gray-300">
                  Rank #{player.rank} • Level {player.level} • {player.country}
                </p>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-5 rounded-2xl shadow-md text-center">
              <h2 className="text-lg font-semibold">Score</h2>
              <p className="mt-2 text-2xl font-bold">{player.score}</p>
            </div>
            <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-5 rounded-2xl shadow-md text-center">
              <h2 className="text-lg font-semibold">Level</h2>
              <p className="mt-2 text-2xl font-bold">{player.level}</p>
            </div>
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-5 rounded-2xl shadow-md text-center">
              <h2 className="text-lg font-semibold">Achievements</h2>
              <p className="mt-2 text-2xl font-bold">{player.achievements.length}</p>
            </div>
          </div>

          {/* Achievements Section */}
          <div className="bg-[#061E1E] rounded-2xl p-6 shadow-lg border border-green-500">
            <h2 className="text-xl font-semibold mb-4">Achievements</h2>
            <ul className="divide-y divide-green-500">
              {player.achievements.map((ach, index) => (
                <li key={index} className="py-3 flex justify-between">
                  <span>{ach.title}</span>
                  <span className="text-gray-400 text-sm">{ach.date}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recent Matches */}
          <div className="bg-[#061E1E] rounded-2xl p-6 shadow-lg border border-green-500">
            <h2 className="text-xl font-semibold mb-4">Recent Matches</h2>
            <ul className="divide-y divide-green-500">
              {player.recentMatches.map((match) => (
                <li key={match.id} className="py-3 flex justify-between">
                  <span>vs {match.opponent}</span>
                  <span
                    className={`font-semibold ${
                      match.result === "Win" ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {match.result} ({match.score} pts)
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PlayerProfilePage;
