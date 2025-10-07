"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image"; // optional for img optimization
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
} from "recharts";

// ---------------- Type Definitions ----------------
interface Achievement {
  id: number;
  title: string;
  description: string;
  date: string;
  type?: "Combat" | "Skill" | "Event";
}

interface PieData {
  name: string;
  value: number;
}

interface LineData {
  month: string;
  count: number;
}

// ---------------- Sample Data ----------------
const achievements: Achievement[] = [
  { id: 1, title: "First Blood", description: "Win your first match", date: "2025-01-12", type: "Combat" },
  { id: 2, title: "MVP", description: "Top player in a tournament", date: "2025-02-20", type: "Skill" },
  { id: 3, title: "Sharp Shooter", description: "Achieve 80% accuracy in a match", date: "2025-03-05", type: "Skill" },
  { id: 4, title: "Event Champion", description: "Win the seasonal event", date: "2025-04-15", type: "Event" },
  { id: 5, title: "Combo Master", description: "Perform 50 combos in a match", date: "2025-05-01", type: "Combat" },
];

// ---------------- Pie Chart Data ----------------
const pieData: PieData[] = [
  { name: "Combat", value: achievements.filter(a => a.type === "Combat").length },
  { name: "Skill", value: achievements.filter(a => a.type === "Skill").length },
  { name: "Event", value: achievements.filter(a => a.type === "Event").length },
];

const COLORS = ["#f7931a", "#627eea", "#00ff9d"];

// ---------------- Line Chart Data ----------------
const lineData: LineData[] = achievements.map((ach) => ({
  month: ach.date.slice(0, 7), // YYYY-MM
  count: 1,
}));

const aggregatedLineData: LineData[] = Object.values(
  lineData.reduce((acc: Record<string, LineData>, cur) => {
    if (!acc[cur.month]) acc[cur.month] = { month: cur.month, count: 0 };
    acc[cur.month].count += cur.count;
    return acc;
  }, {} as Record<string, LineData>)
);

// ---------------- Main Component ----------------
const AchievementsPage: React.FC = () => {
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
      router.push("/achievements");
    }
  }, [router]);

  if (!isAuthenticated) return null;

  return (
    <div className="flex min-h-screen bg-[#0B0F19] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-8 space-y-8 overflow-y-auto">
          <h1 className="text-3xl font-bold">Achievements</h1>

          {/* Achievements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.map((ach) => (
              <div key={ach.id} className="bg-[#061E1E] p-4 rounded-2xl shadow-lg border border-green-500">
                <h2 className="text-xl font-semibold">{ach.title}</h2>
                <p className="text-gray-400">{ach.description}</p>
                <p className="text-gray-400 text-sm">{ach.date}</p>
                <p className="text-gray-400 text-sm italic">{ach.type}</p>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <div className="bg-[#061E1E] rounded-2xl p-6 shadow-lg border border-green-500">
              <h2 className="text-xl font-semibold mb-4">Achievements by Type</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={100} label>
                    {pieData.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Line Chart */}
            <div className="bg-[#061E1E] rounded-2xl p-6 shadow-lg border border-green-500">
              <h2 className="text-xl font-semibold mb-4">Achievements Over Time</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={aggregatedLineData}>
                  <XAxis dataKey="month" stroke="#ccc" />
                  <YAxis stroke="#ccc" />
                  <Tooltip />
                  <Line type="monotone" dataKey="count" stroke="#00ff9d" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AchievementsPage;
