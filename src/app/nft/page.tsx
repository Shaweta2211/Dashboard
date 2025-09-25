"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/app/components/Navbar";
import Sidebar from "@/app/components/Sidebar";
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";

// ----- Sample Data -----
const volumeData = [
  { month: "Jan", volume: 320 },
  { month: "Feb", volume: 410 },
  { month: "Mar", volume: 280 },
  { month: "Apr", volume: 500 },
  { month: "May", volume: 460 },
  { month: "Jun", volume: 520 },
];

const genreStrength = [
  { genre: "Art", value: 90 },
  { genre: "Gaming", value: 70 },
  { genre: "Music", value: 65 },
  { genre: "Collectibles", value: 80 },
  { genre: "Metaverse", value: 55 },
];

const transactions = [
  { id: 1, name: "BoredApe #1234", price: "2.3 ETH", time: "5m ago" },
  { id: 2, name: "Azuki #501", price: "1.1 ETH", time: "20m ago" },
  { id: 3, name: "CloneX #77", price: "3.8 ETH", time: "1h ago" },
];

// ----- Page -----
export default function NftPage() {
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
        router.push("/nft");
      }
    }, [router]);
  
    if (!isAuthenticated) return null;
    
  return (
    <div className="flex min-h-screen bg-gradient-to-br bg-[#0B0F19] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="flex-1 p-8 space-y-8 overflow-y-auto">
          {/* Header */}
          <h1 className="text-3xl font-extrabold tracking-wide">NFT Insights</h1>

          {/* Top Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-5 rounded-2xl shadow-md">
              <h2 className="text-sm uppercase">Wallet Balance</h2>
              <p className="text-3xl font-bold mt-1">18.4 ETH</p>
            </div>
            <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-5 rounded-2xl shadow-md">
              <h2 className="text-sm uppercase">Total NFTs</h2>
              <p className="text-3xl font-bold mt-1">245</p>
            </div>
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-5 rounded-2xl shadow-md">
              <h2 className="text-sm uppercase">Floor Gain (24h)</h2>
              <p className="text-3xl font-bold mt-1">+12%</p>
            </div>
          </div>

          {/* Charts + Transactions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Volume Trend (Composed Chart) */}
            <div className="lg:col-span-2 bg-[#061E1E] rounded-2xl p-6 shadow-lg border border-green-500">
              <h2 className="text-lg font-semibold mb-4">Marketplace Volume</h2>
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={volumeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="month" stroke="#cbd5e1" />
                  <YAxis stroke="#cbd5e1" />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="volume"
                    fill="#8b5cf6"
                    stroke="#8b5cf6"
                    fillOpacity={0.25}
                  />
                  <Bar dataKey="volume" barSize={40} fill="#38bdf8" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            {/* Genre Radar */}
            <div className="bg-[#061E1E] rounded-2xl p-6 shadow-lg border border-green-500">
              <h2 className="text-lg font-semibold mb-4">Genre Popularity</h2>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={genreStrength}>
                  <PolarGrid stroke="#334155" />
                  <PolarAngleAxis dataKey="genre" stroke="#cbd5e1" />
                  <PolarRadiusAxis stroke="#cbd5e1" angle={30} />
                  <Radar
                    name="Popularity"
                    dataKey="value"
                    stroke="#facc15"
                    fill="#facc15"
                    fillOpacity={0.5}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-[#061E1E] rounded-2xl p-6 shadow-lg border border-green-500">
            <h2 className="text-lg font-semibold mb-4">Recent Transactions</h2>
            <ul className="divide-y divide-green-500">
              {transactions.map((tx) => (
                <li
                  key={tx.id}
                  className="flex justify-between items-center py-3"
                >
                  <span className="font-medium">{tx.name}</span>
                  <div className="text-sm text-gray-300">
                    {tx.price} • {tx.time}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </main>
      </div>
    </div>
  );
}
