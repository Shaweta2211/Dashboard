"use client";

import React, { useState, useEffect } from "react";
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

// ---------------- Type Definitions ----------------
interface Match {
  id: number;
  name: string;
  status: "Upcoming" | "Live" | "Finished";
  date: string;
}

interface LineData {
  date: string;
  count: number;
}

interface BarData {
  name: string;
  matches: number;
}

interface AreaData {
  date: string;
  Live: number;
  Upcoming: number;
  Finished: number;
}

// ---------------- Sample Data ----------------
const matches: Match[] = [
  { id: 1, name: "ShadowSlayer vs PixelNinja", status: "Live",     date: "2025-09-17 14:00" },
  { id: 2, name: "DragonHeart vs NovaStrike",  status: "Upcoming", date: "2025-09-18 16:00" },
  { id: 3, name: "CyberWolf vs RogueByte",     status: "Finished", date: "2025-09-16 18:00" },
  { id: 4, name: "NeonBlade vs ShadowSlayer",  status: "Upcoming", date: "2025-09-19 12:00" },
  { id: 5, name: "PixelNinja vs DragonHeart",  status: "Live",     date: "2025-09-17 16:00" },
];

// ---------------- Pie Chart ----------------
const statusData = [
  { name: "Live",     value: matches.filter(m => m.status === "Live").length },
  { name: "Upcoming", value: matches.filter(m => m.status === "Upcoming").length },
  { name: "Finished", value: matches.filter(m => m.status === "Finished").length },
];
const COLORS = ["#00ff9d", "#627eea", "#f7931a"];

// ---------------- Line Chart ----------------
const lineData: LineData[] = matches.map(m => ({ date: m.date.split(" ")[0], count: 1 }));

const aggregatedLineData: LineData[] = Object.values(
  lineData.reduce((acc: Record<string, LineData>, cur: LineData) => {
    if (!acc[cur.date]) acc[cur.date] = { date: cur.date, count: 0 };
    acc[cur.date].count += cur.count;
    return acc;
  }, {} as Record<string, LineData>)
);

// ---------------- Bar Chart ----------------
const playerCounts: Record<string, number> = {};
matches.forEach(m => {
  const [p1, p2] = m.name.split(" vs ");
  playerCounts[p1] = (playerCounts[p1] || 0) + 1;
  playerCounts[p2] = (playerCounts[p2] || 0) + 1;
});
const barData: BarData[] = Object.keys(playerCounts).map(name => ({
  name,
  matches: playerCounts[name],
}));

// ---------------- Area Chart ----------------
const dates = Array.from(new Set(matches.map(m => m.date.split(" ")[0])));
const areaData: AreaData[] = dates.map(date => ({
  date,
  Live:     matches.filter(m => m.date.startsWith(date) && m.status === "Live").length,
  Upcoming: matches.filter(m => m.date.startsWith(date) && m.status === "Upcoming").length,
  Finished: matches.filter(m => m.date.startsWith(date) && m.status === "Finished").length,
}));

// ---------------- Main Component ----------------
const MatchTrackerPage: React.FC = () => {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [filter, setFilter] = useState<"All" | "Live" | "Upcoming" | "Finished">("All");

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
      router.push("/matches");
    }
  }, [router]);

  if (!isAuthenticated) return null;

  const filteredMatches =
    filter === "All" ? matches : matches.filter(m => m.status === filter);

  return (
    <div className="flex min-h-screen bg-[#0B0F19] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-8 space-y-8 overflow-y-auto">
          <h1 className="text-3xl font-bold">Match Tracker</h1>

          {/* Filter Buttons */}
          <div className="flex gap-4 mb-4">
            {["All", "Live", "Upcoming", "Finished"].map(f => (
              <button
                key={f}
                className={`px-4 py-2 rounded-lg border border-green-500 ${
                  filter === f ? "bg-purple-500" : "bg-[#061E1E]"
                }`}
                onClick={() => setFilter(f as "All" | "Live" | "Upcoming" | "Finished")}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Match List */}
          <div className="bg-[#061E1E] rounded-2xl p-4 shadow-lg border border-green-500">
            <ul className="divide-y divide-green-500">
              {filteredMatches.map(m => (
                <li key={m.id} className="py-3 flex justify-between">
                  <span>{m.name}</span>
                  <span
                    className={`font-semibold ${
                      m.status === "Live" ? "text-green-400" : "text-gray-400"
                    }`}
                  >
                    {m.status}
                  </span>
                  <span className="text-gray-400">{m.date}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <div className="bg-[#061E1E] rounded-2xl p-6 shadow-lg border border-green-500">
              <h2 className="text-xl font-semibold mb-4">
                Match Status Distribution
              </h2>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={statusData} dataKey="value" nameKey="name" outerRadius={80} label>
                    {statusData.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Line Chart */}
            <div className="bg-[#061E1E] rounded-2xl p-6 shadow-lg border border-green-500">
              <h2 className="text-xl font-semibold mb-4">Matches Over Dates</h2>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={aggregatedLineData}>
                  <XAxis dataKey="date" stroke="#ccc" />
                  <YAxis stroke="#ccc" />
                  <Tooltip />
                  <Line type="monotone" dataKey="count" stroke="#00ff9d" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Bar Chart */}
            <div className="bg-[#061E1E] rounded-2xl p-6 shadow-lg border border-green-500">
              <h2 className="text-xl font-semibold mb-4">
                Top Player Participation
              </h2>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={barData}>
                  <XAxis dataKey="name" stroke="#ccc" />
                  <YAxis stroke="#ccc" />
                  <Tooltip />
                  <Bar dataKey="matches" fill="#627eea" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Area Chart */}
            <div className="bg-[#061E1E] rounded-2xl p-6 shadow-lg border border-green-500">
              <h2 className="text-xl font-semibold mb-4">
                Match Status Over Time
              </h2>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={areaData}>
                  <XAxis dataKey="date" stroke="#ccc" />
                  <YAxis stroke="#ccc" />
                  <Tooltip />
                  <Area type="monotone" dataKey="Live"     stackId="1" stroke="#00ff9d" fill="#00ff9d" fillOpacity={0.3} />
                  <Area type="monotone" dataKey="Upcoming" stackId="1" stroke="#627eea" fill="#627eea" fillOpacity={0.3} />
                  <Area type="monotone" dataKey="Finished" stackId="1" stroke="#f7931a" fill="#f7931a" fillOpacity={0.3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MatchTrackerPage;
