"use client";

import Navbar from "@/app/components/Navbar";
import Sidebar from "@/app/components/Sidebar";
import React, { useState,useEffect } from "react";
import { useRouter } from "next/navigation";

// ----- Type Definitions -----
interface Player {
  rank: number;
  name: string;
  score: number;
  country: string;
}

// ----- Sample Data -----
const players: Player[] = [
  { rank: 1, name: "ShadowSlayer", score: 4520, country: "US" },
  { rank: 2, name: "PixelNinja", score: 4410, country: "JP" },
  { rank: 3, name: "DragonHeart", score: 4205, country: "UK" },
  { rank: 4, name: "NovaStrike", score: 3990, country: "IN" },
  { rank: 5, name: "CyberWolf", score: 3850, country: "CA" },
  { rank: 6, name: "RogueByte", score: 3750, country: "FR" },
  { rank: 7, name: "NeonBlade", score: 3600, country: "BR" },
];

const LeaderBoardPage: React.FC = () => {
  const [query, setQuery] = useState<string>("");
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
          router.push("/leaderboard");
        }
      }, [router]);
    
      if (!isAuthenticated) return null;

  const filteredPlayers = players.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-[#0B0F19] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="flex-1 p-8 space-y-8 overflow-y-auto">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-3xl font-extrabold tracking-wide">
              Global Leaderboard
            </h1>

            <input
              type="text"
              placeholder="Search player..."
              className="mt-4 sm:mt-0 bg-[#061E1E] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {/* Highlight Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-5 rounded-2xl shadow-md text-center ">
              <h2 className="text-lg font-semibold">Top Player</h2>
              <p className="mt-2 text-2xl font-bold">{players[0].name}</p>
            </div>
            <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-5 rounded-2xl shadow-md text-center">
              <h2 className="text-lg font-semibold">Total Players</h2>
              <p className="mt-2 text-2xl font-bold">{players.length}</p>
            </div>
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-5 rounded-2xl shadow-md text-center">
              <h2 className="text-lg font-semibold">Highest Score</h2>
              <p className="mt-2 text-2xl font-bold">{players[0].score}</p>
            </div>
          </div>

          {/* Leaderboard Table */}
          <div className="bg-[#061E1E] rounded-2xl shadow-lg overflow-hidden border border-green-500">
            <table className="min-w-full text-left">
              <thead className="bg-[#061E1E] text-gray-300 text-sm">
                <tr>
                  <th className="px-6 py-3">Rank</th>
                  <th className="px-6 py-3">Player</th>
                  <th className="px-6 py-3">Score</th>
                  <th className="px-6 py-3">Country</th>
                </tr>
              </thead>
              <tbody>
                {filteredPlayers.length > 0 ? (
                  filteredPlayers.map((player) => (
                    <tr
                      key={player.rank}
                      className="border-b  border-green-500 hover:bg-[#273449] "
                    >
                      <td className="px-6 py-4 font-bold text-purple-400">
                        #{player.rank}
                      </td>
                      <td className="px-6 py-4">{player.name}</td>
                      <td className="px-6 py-4">{player.score}</td>
                      <td className="px-6 py-4">{player.country}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-6 py-6 text-center text-gray-400"
                    >
                      No players found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
};

export default LeaderBoardPage;
