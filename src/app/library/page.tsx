"use client";

import React,{useState, useEffect} from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/app/components/Navbar";
import Sidebar from "@/app/components/Sidebar";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
} from "recharts";

interface Game {
  id: number;
  title: string;
  genre: string;
  releaseYear: number;
  rating?: number;
}

const games: Game[] = [
  { id: 1, title: "Shadow Quest", genre: "Action RPG", releaseYear: 2024, rating: 4.5 },
  { id: 2, title: "Pixel Arena", genre: "Fighting", releaseYear: 2023, rating: 4.2 },
  { id: 3, title: "Dragon Realms", genre: "MMORPG", releaseYear: 2025, rating: 4.8 },
  { id: 4, title: "Cyber Fighters", genre: "Fighting", releaseYear: 2024, rating: 4.1 },
  { id: 5, title: "Mystic Lands", genre: "Action RPG", releaseYear: 2025, rating: 4.7 },
  { id: 6, title: "Pixel Warriors", genre: "MMORPG", releaseYear: 2023, rating: 4.3 },
];

// Charts Data
const genreData = [
  { name: "Action RPG", value: games.filter((g) => g.genre === "Action RPG").length },
  { name: "Fighting", value: games.filter((g) => g.genre === "Fighting").length },
  { name: "MMORPG", value: games.filter((g) => g.genre === "MMORPG").length },
];

const COLORS = ["#f7931a", "#627eea", "#00ff9d"];

const releaseData = [2023, 2024, 2025].map((year) => ({
  year,
  count: games.filter((g) => g.releaseYear === year).length,
}));

const ratingData = games.map((g) => ({ title: g.title, rating: g.rating }));

const areaData = [2023, 2024, 2025].map((year) => ({
  year,
  "Action RPG": games.filter((g) => g.releaseYear === year && g.genre === "Action RPG").length,
  Fighting: games.filter((g) => g.releaseYear === year && g.genre === "Fighting").length,
  MMORPG: games.filter((g) => g.releaseYear === year && g.genre === "MMORPG").length,
}));

const GameLibraryPage: React.FC = () => {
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
          router.push("/library");
        }
      }, [router]);
    
      if (!isAuthenticated) return null;

  return (
    <div className="flex min-h-screen bg-[#0B0F19] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-8 space-y-8 overflow-y-auto">
          <h1 className="text-3xl font-bold">Game Library</h1>

          {/* Games Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {games.map((game) => (
              <div key={game.id} className="bg-[#061E1E] p-4 rounded-2xl shadow-lg border border-green-500">
                <h2 className="text-xl font-semibold">{game.title}</h2>
                <p className="text-gray-400">{game.genre}</p>
                <p className="text-gray-400">Released: {game.releaseYear}</p>
                <p className="text-gray-400">Rating: {game.rating}</p>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <div className="bg-[#061E1E] rounded-2xl p-6 shadow-lg border border-green-500">
              <h2 className="text-xl font-semibold mb-4">Games by Genre</h2>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={genreData} dataKey="value" nameKey="name" outerRadius={80} label>
                    {genreData.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Bar Chart */}
            <div className="bg-[#061E1E] rounded-2xl p-6 shadow-lg border border-green-500">
              <h2 className="text-xl font-semibold mb-4">Games Released Per Year</h2>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={releaseData}>
                  <XAxis dataKey="year" stroke="#ccc" />
                  <YAxis stroke="#ccc" />
                  <Tooltip />
                  <Bar dataKey="count" fill="#627eea" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Line Chart */}
            <div className="bg-[#061E1E] rounded-2xl p-6 shadow-lg border border-green-500">
              <h2 className="text-xl font-semibold mb-4">Top Rated Games</h2>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={ratingData}>
                  <XAxis dataKey="title" stroke="#ccc" />
                  <YAxis stroke="#ccc" />
                  <Tooltip />
                  <Line type="monotone" dataKey="rating" stroke="#00ff9d" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Area Chart */}
            <div className="bg-[#061E1E] rounded-2xl p-6 shadow-lg border border-green-500">
              <h2 className="text-xl font-semibold mb-4">Games Count by Genre Over Years</h2>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={areaData}>
                  <XAxis dataKey="year" stroke="#ccc" />
                  <YAxis stroke="#ccc" />
                  <Tooltip />
                  <Area type="monotone" dataKey="Action RPG" stackId="1" stroke="#f7931a" fill="#f7931a" fillOpacity={0.3} />
                  <Area type="monotone" dataKey="Fighting" stackId="1" stroke="#627eea" fill="#627eea" fillOpacity={0.3} />
                  <Area type="monotone" dataKey="MMORPG" stackId="1" stroke="#00ff9d" fill="#00ff9d" fillOpacity={0.3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default GameLibraryPage;
