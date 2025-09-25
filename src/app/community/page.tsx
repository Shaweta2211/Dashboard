"use client";

import React,{useState,useEffect} from "react";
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
} from "recharts";

interface Member {
  id: number;
  name: string;
  status: "Online" | "Offline";
}

const members: Member[] = [
  { id: 1, name: "ShadowSlayer", status: "Online" },
  { id: 2, name: "PixelNinja", status: "Offline" },
  { id: 3, name: "DragonHeart", status: "Online" },
  { id: 4, name: "NovaStrike", status: "Offline" },
  { id: 5, name: "CyberWolf", status: "Online" },
  { id: 6, name: "RogueByte", status: "Offline" },
  { id: 7, name: "NeonBlade", status: "Online" },
];

// ----- Pie Chart Data -----
const pieData = [
  {
    name: "Online",
    value: members.filter((m) => m.status === "Online").length,
  },
  {
    name: "Offline",
    value: members.filter((m) => m.status === "Offline").length,
  },
];

const COLORS = ["#00ff9d", "#999"];

const weeklyActivity = [
  { day: "Mon", active: 5 },
  { day: "Tue", active: 6 },
  { day: "Wed", active: 4 },
  { day: "Thu", active: 7 },
  { day: "Fri", active: 6 },
  { day: "Sat", active: 8 },
  { day: "Sun", active: 5 },
];

const CommunityPage: React.FC = () => {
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
          router.push("/community");
        }
      }, [router]);
    
      if (!isAuthenticated) return null;

  return (
    <div className="flex min-h-screen bg-[#0B0F19] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-8 space-y-8 overflow-y-auto">
          <h1 className="text-3xl font-bold">Community</h1>

          {/* Members List */}
          <ul className="bg-[#061E1E] rounded-2xl shadow-lg divide-y divide-green-500 p-4 border border-green-500">
            {members.map((m) => (
              <li key={m.id} className="py-3 flex justify-between">
                <span>{m.name}</span>
                <span
                  className={m.status === "Online" ? "text-green-400" : "text-gray-400"}
                >
                  {m.status}
                </span>
              </li>
            ))}
          </ul>

          {/* Stats + Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Online/Offline Pie Chart */}
            <div className="bg-[#061E1E] rounded-2xl p-6 shadow-lg border border-green-500">
              <h2 className="text-xl font-semibold mb-4">Online vs Offline</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={100}
                    label
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Weekly Active Members Line Chart */}
            <div className="bg-[#061E1E] rounded-2xl p-6 shadow-lg border border-green-500">
              <h2 className="text-xl font-semibold mb-4">Weekly Active Members</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={weeklyActivity}>
                  <XAxis dataKey="day" stroke="#ccc" />
                  <YAxis stroke="#ccc" />
                  <Tooltip />
                  <Line type="monotone" dataKey="active" stroke="#00ff9d" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CommunityPage;
