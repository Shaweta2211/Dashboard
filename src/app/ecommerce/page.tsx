"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import Navbar from "@/app/components/Navbar";
import Sidebar from "@/app/components/Sidebar";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  PieChart,
  Pie,
  Cell,
  ComposedChart,
  Line,
  Bar,
} from "recharts";

// ----- Chart Data Types -----
type AreaDatum = { month: string; users: number; sales: number };
type RadarDatum = { subject: string; A: number; B: number };
type PieDatum = { name: string; value: number };
type ComposedDatum = { month: string; revenue: number; profit: number };

// ----- Data -----
const areaData: AreaDatum[] = [
  { month: "Jan", users: 400, sales: 240 },
  { month: "Feb", users: 300, sales: 139 },
  { month: "Mar", users: 200, sales: 980 },
  { month: "Apr", users: 278, sales: 390 },
];

const radarData: RadarDatum[] = [
  { subject: "Math", A: 120, B: 110 },
  { subject: "Science", A: 98, B: 130 },
  { subject: "English", A: 86, B: 130 },
  { subject: "History", A: 99, B: 100 },
];

const pieData: PieDatum[] = [
  { name: "Chrome", value: 400 },
  { name: "Firefox", value: 300 },
  { name: "Edge", value: 200 },
  { name: "Safari", value: 100 },
];
const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

const composedData: ComposedDatum[] = [
  { month: "Jan", revenue: 4000, profit: 2400 },
  { month: "Feb", revenue: 3000, profit: 1398 },
  { month: "Mar", revenue: 2000, profit: 9800 },
  { month: "Apr", revenue: 2780, profit: 3908 },
];

export default function ChartsPage() {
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
      router.push("/ecommerce");
    }
  }, [router]);

  if (!isAuthenticated) return null;

  // Stats
  const totalOrders = 2388;
  const totalSales = 32981;
  const totalRevenue = 1_432_145;
  const totalProfit = 645;

  return (
    <div className="flex h-screen bg-[#0B0F19] text-green-200">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <Navbar />

        <div className="p-6 space-y-6 overflow-y-auto">
          <h2 className="text-3xl font-bold text-green-300 mb-4">📊 Ecommerce</h2>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <StatCard label="Total Orders" value={totalOrders} />
            <StatCard label="Total Sales" value={totalSales.toLocaleString()} />
            <StatCard
              label="Total Revenue"
              value={`$${totalRevenue.toLocaleString()}`}
            />
            <StatCard label="Total Profit" value={`$${totalProfit}`} />
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ChartCard title="Area Chart">
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={areaData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="users"
                    stackId="1"
                    stroke="#8884d8"
                    fill="#8884d8"
                  />
                  <Area
                    type="monotone"
                    dataKey="sales"
                    stackId="1"
                    stroke="#82ca9d"
                    fill="#82ca9d"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Radar Chart">
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" />
                  <PolarRadiusAxis />
                  <Radar
                    name="Student A"
                    dataKey="A"
                    stroke="#8884d8"
                    fill="#8884d8"
                    fillOpacity={0.6}
                  />
                  <Radar
                    name="Student B"
                    dataKey="B"
                    stroke="#82ca9d"
                    fill="#82ca9d"
                    fillOpacity={0.6}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Pie Chart">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" outerRadius={100} label>
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Composed Chart">
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={composedData}>
                  <CartesianGrid stroke="#f5f5f5" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="revenue" barSize={20} fill="#413ea0" />
                  <Line type="monotone" dataKey="profit" stroke="#ff7300" />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </div>
      </div>
    </div>
  );
}

// ----- Small Reusable UI Helpers -----
function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-[#061E1E] p-4 rounded-lg border border-green-500">
      <p>{label}</p>
      <h2 className="text-xl font-bold">{value}</h2>
    </div>
  );
}

function ChartCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[#061E1E] shadow rounded-2xl p-4 border border-green-500">
      <h2 className="text-lg font-semibold mb-2 text-gray-300">{title}</h2>
      {children}
    </div>
  );
}
