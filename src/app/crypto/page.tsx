"use client";

import React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/app/components/Navbar";
import Sidebar from "@/app/components/Sidebar";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  BarChart,
  Bar,
} from "recharts";

type LineDatum = { name: string; BTC: number; ETH: number };
type PieDatum = { name: string; value: number };
type AreaDatum = { name: string; value: number };
type BarDatum = { name: string; value: number; month: string };

const lineData: LineDatum[] = [
  { name: "Mon", BTC: 32000, ETH: 2000 },
  { name: "Tue", BTC: 33000, ETH: 2100 },
  { name: "Wed", BTC: 31000, ETH: 1900 },
  { name: "Thu", BTC: 34000, ETH: 2200 },
  { name: "Fri", BTC: 35000, ETH: 2300 },
];

const pieData: PieDatum[] = [
  { name: "Bitcoin", value: 40 },
  { name: "Ethereum", value: 30 },
  { name: "Solana", value: 20 },
  { name: "Others", value: 10 },
];

const areaData: AreaDatum[] = [
  { name: "Mon", value: 50 },
  { name: "Tue", value: 80 },
  { name: "Wed", value: 85 },
  { name: "Thu", value: 90 },
];

const barData: BarDatum[] = [
  { name: "Screen", value: 40, month: "Jan" },
  { name: "Screen1", value: 30, month: "Feb" },
  { name: "Screen2", value: 60, month: "Mar" },
  { name: "Screen3", value: 70, month: "Apr" },
];

const COLORS = ["#f7931a", "#627eea", "#00ff9d", "#999"];

export default function CryptoPage() {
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
        router.push("/crypto");
      }
    }, [router]);
  
    if (!isAuthenticated) return null;

  return (
    <div className="flex min-h-screen bg-[#0B0F19] text-white">
          <Sidebar />
          <div className="flex-1 flex flex-col">
            <Navbar />
        <div className="flex-1 p-6 overflow-y-auto">
          <h1 className="text-2xl font-bold mb-6">Crypto Dashboard</h1>

          {/* Wallet Card */}
          <div className="bg-[#061E1E] p-4 rounded-2xl mb-6 shadow-lg border border-green-700">
            <h2 className="text-xl">Wallet Balance</h2>
            <p className="text-3xl font-bold mt-2">$25,320.55</p>
            <span className="text-green-400">+12.5% Today</span>
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Line Chart */}
            <div className="bg-[#061E1E] p-4 rounded-2xl shadow-lg border border-green-700">
              <h2 className="text-lg mb-4">BTC vs ETH Price Trend</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={lineData}>
                  <XAxis dataKey="name" stroke="#ccc" />
                  <YAxis stroke="#ccc" />
                  <Tooltip />
                  <Line type="monotone" dataKey="BTC" stroke="#f7931a" strokeWidth={2} />
                  <Line type="monotone" dataKey="ETH" stroke="#627eea" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Pie Chart */}
            <div className="bg-[#061E1E] p-4 rounded-2xl shadow-lg border border-green-700">
              <h2 className="text-lg mb-4">Portfolio Allocation</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" outerRadius={100} label>
                    {pieData.map((_, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Area Chart */}
            <div className="bg-[#061E1E] p-4 rounded-2xl shadow-lg border border-green-700">
              <h2 className="text-lg mb-4">User Growth Trend</h2>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={areaData}>
                  <XAxis dataKey="name" stroke="#ccc" />
                  <YAxis stroke="#ccc" />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#00ff9d"
                    fill="#00ff9d"
                    fillOpacity={0.3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Bar Chart */}
            <div className="bg-[#061E1E] p-4 rounded-2xl shadow-lg border border-green-700">
              <h2 className="text-lg mb-4">Monthly Screen Values</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barData}>
                  <XAxis dataKey="month" stroke="#ccc" />
                  <YAxis stroke="#ccc" />
                  <Tooltip />
                  <Bar dataKey="value" fill="#f7931a" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
