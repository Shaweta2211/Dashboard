"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/app/components/Sidebar";
import Navbar from "@/app/components/Navbar";
import {
  LineChart, Line, BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis,
  PolarRadiusAxis, Radar, CartesianGrid, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, ScatterChart, Scatter,
  ComposedChart, Treemap,
} from "recharts";

export default function GamingDashboard() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // ✅ Auth Check
  useEffect(() => {
    const cookies = document.cookie.split(";").reduce((acc, current) => {
      const [name, value] = current.split("=").map(s => s.trim());
      acc[name] = value;
      return acc;
    }, {} as Record<string, string>);

    if (!cookies.authToken) {
      router.replace("/login");
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  if (!isAuthenticated) return null;

  // 📊 Chart Data
  const lineData = [
    { name: "Jan", value: 40 }, { name: "Feb", value: 30 },
    { name: "Mar", value: 50 }, { name: "Apr", value: 70 }
  ];

  const barData = [
    { name: "Player1", value: 90 },
    { name: "Player2", value: 70 },
    { name: "Player3", value: 50 }
  ];

  const radarData = [
    { subject: "Chrome", A: 120 },
    { subject: "Firefox", A: 98 },
    { subject: "Edge", A: 86 },
    { subject: "Safari", A: 99 },
    { subject: "Opera", A: 85 }
  ];

  const pieData = [
    { name: "Wins", value: 400 },
    { name: "Losses", value: 300 },
    { name: "Draws", value: 300 },
  ];

  const scatterData = [
    { x: 1, y: 400, name: "Player1" },
    { x: 2, y: 300, name: "Player2" },
    { x: 3, y: 200, name: "Player3" },
    { x: 4, y: 278, name: "Player4" },
    { x: 5, y: 189, name: "Player5" },
  ];

  const composedData = [
    { name: "Player1", score: 400, time: 2400 },
    { name: "Player2", score: 300, time: 4567 },
    { name: "Player3", score: 200, time: 1398 },
  ];

  const treemapData = [
    { name: "Wins", size: 400 },
    { name: "Losses", size: 300 },
    { name: "Draws", size: 300 },
  ];

  const dottedLineData = [
    { name: "Week1", value: 30 },
    { name: "Week2", value: 50 },
    { name: "Week3", value: 20 },
    { name: "Week4", value: 80 },
  ];

  return (
    <div className="min-h-screen flex bg-[#0B0F19] text-green-200">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Area */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <Navbar />

        {/* Dashboard Content */}
        <main className="p-6">
          <h2 className="text-3xl font-bold text-green-300 mb-4">🎮 Gaming Dashboard</h2>
          <p className="text-green-400 mb-6">Welcome to your gaming analytics hub.</p>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-[#061E1E] p-4 rounded-lg border border-green-500">
              <p className="text-sm text-green-400">Total Players</p>
              <p className="text-2xl font-bold">1,245</p>
            </div>
            <div className="bg-[#061E1E] p-4 rounded-lg border border-green-500">
              <p className="text-sm text-green-400">Matches Played</p>
              <p className="text-2xl font-bold">320</p>
            </div>
            <div className="bg-[#061E1E] p-4 rounded-lg border border-green-500">
              <p className="text-sm text-green-400">Win Rate</p>
              <p className="text-2xl font-bold">58%</p>
            </div>
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Line Chart */}
            <div className="bg-[#061E1E] p-4 rounded-lg border border-green-500 col-span-2">
              <h2 className="text-lg font-bold mb-3">Distance Covered</h2>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#14532d" />
                  <XAxis dataKey="name" stroke="#22c55e" />
                  <YAxis stroke="#22c55e" />
                  <Tooltip contentStyle={{ backgroundColor: "#061E1E", border: "1px solid #22c55e" }} />
                  <Line type="monotone" dataKey="value" stroke="#22c55e" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Radar Chart */}
            <div className="bg-[#061E1E] p-4 rounded-lg border border-green-500">
              <h2 className="text-lg font-bold mb-3">Energy Block</h2>
              <ResponsiveContainer width="100%" height={200}>
                <RadarChart outerRadius={80} data={radarData}>
                  <PolarGrid stroke="#14532d" />
                  <PolarAngleAxis dataKey="subject" stroke="#22c55e" />
                  <PolarRadiusAxis stroke="#22c55e" />
                  <Radar dataKey="A" stroke="#22c55e" fill="#22c55e" fillOpacity={0.6} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Bar Chart */}
            <div className="bg-[#061E1E] p-4 rounded-lg border border-green-500">
              <h2 className="text-lg font-bold mb-3">Top Players</h2>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#14532d" />
                  <XAxis dataKey="name" stroke="#22c55e" />
                  <YAxis stroke="#22c55e" />
                  <Tooltip contentStyle={{ backgroundColor: "#061E1E", border: "1px solid #22c55e" }} />
                  <Bar dataKey="value" fill="#22c55e" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Pie Chart */}
            <div className="bg-[#061E1E] p-4 rounded-lg border border-green-500">
              <h2 className="text-lg font-bold mb-3">Player Performance</h2>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Tooltip contentStyle={{ backgroundColor: "#061E1E", border: "1px solid #22c55e" }} />
                  <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={60} fill="#22c55e" label>
                    {pieData.map((entry, i) => (
                      <Cell key={i} fill={i % 2 === 0 ? "#22c55e" : "#14532d"} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Scatter Chart */}
            <div className="bg-[#061E1E] p-4 rounded-lg border border-green-500">
              <h2 className="text-lg font-bold mb-3">Scatter Performance</h2>
              <ResponsiveContainer width="100%" height={200}>
                <ScatterChart>
                  <CartesianGrid />
                  <XAxis type="number" dataKey="x" stroke="#22c55e" />
                  <YAxis type="number" dataKey="y" stroke="#22c55e" />
                  <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                  <Scatter data={scatterData} fill="#22c55e" />
                </ScatterChart>
              </ResponsiveContainer>
            </div>

            {/* Composed Chart */}
            <div className="bg-[#061E1E] p-4 rounded-lg border border-green-500">
              <h2 className="text-lg font-bold mb-3">Performance Overview</h2>
              <ResponsiveContainer width="100%" height={200}>
                <ComposedChart data={composedData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#14532d" />
                  <XAxis dataKey="name" stroke="#22c55e" />
                  <YAxis stroke="#22c55e" />
                  <Tooltip contentStyle={{ backgroundColor: "#061E1E", border: "1px solid #22c55e" }} />
                  <Bar dataKey="score" fill="#22c55e" />
                  <Line type="monotone" dataKey="time" stroke="#ff7300" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            {/* Treemap */}
            <div className="bg-[#061E1E] p-4 rounded-lg border border-green-500">
              <h2 className="text-lg font-bold mb-3">Results Distribution</h2>
              <ResponsiveContainer width="100%" height={200}>
                <Treemap data={treemapData} dataKey="size" stroke="#fff" fill="#22c55e" />
              </ResponsiveContainer>
            </div>

            {/* Dotted Line Chart */}
            <div className="bg-[#061E1E] p-4 rounded-lg border border-green-500">
              <h2 className="text-lg font-bold mb-3">Weekly Performance</h2>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={dottedLineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#14532d" />
                  <XAxis dataKey="name" stroke="#22c55e" />
                  <YAxis stroke="#22c55e" />
                  <Tooltip contentStyle={{ backgroundColor: "#061E1E", border: "1px solid #22c55e" }} />
                  <Line dataKey="value" stroke="#22c55e" strokeWidth={2} strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
