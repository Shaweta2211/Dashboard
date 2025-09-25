"use client";
import { useState,useEffect } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import Navbar from "@/app/components/Navbar";
import Sidebar from "@/app/components/Sidebar";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from "recharts";


const LineChartJS = dynamic(() => import("react-chartjs-2").then((mod) => mod.Line), { ssr: false });


import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip as ChartTooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  ChartTooltip,
  Legend
);

// ✅ Data
const trafficData = [
  { name: "Mon", visits: 1200 },
  { name: "Tue", visits: 2100 },
  { name: "Wed", visits: 800 },
  { name: "Thu", visits: 1600 },
  { name: "Fri", visits: 900 },
];

const salesData = [
  { name: "Jan", sales: 4000 },
  { name: "Feb", sales: 3000 },
  { name: "Mar", sales: 5000 },
  { name: "Apr", sales: 4780 },
  { name: "May", sales: 5890 },
];

const pieData = [
  { name: "Electronics", value: 400 },
  { name: "Clothing", value: 300 },
  { name: "Groceries", value: 300 },
  { name: "Books", value: 200 },
];
const COLORS = ["#22c55e", "#3b82f6", "#facc15", "#f43f5e"];

// Chart.js datasets
const salesDataJS = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  datasets: [
    {
      label: "Sales Growth",
      data: [1200, 1900, 3000, 2500, 4000, 4500],
      borderColor: "#22c55e",
      backgroundColor: "rgba(34,197,94,0.2)",
      fill: true,
    },
  ],
};



// Stats cards
const stats = [
  { title: "Revenue", value: "$12,345", change: "+12%", color: "green" },
  { title: "Orders", value: "1,234", change: "-5%", color: "blue" },
  { title: "Users", value: "5,678", change: "+8%", color: "green" },
  { title: "Feedback", value: "432", change: "+2%", color: "blue" },
];
const colorMap: Record<string, string> = {
  green: "text-green-400",
  blue: "text-blue-400",
};

// Reusable card
function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#061E1E] rounded-2xl shadow-md p-4 border border-green-500">
      <h2 className="text-lg font-semibold text-green-300 mb-4">{title}</h2>
      {children}
    </div>
  );
}

export default function AnalyticsPage() {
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
    
  return (
    <div className="flex min-h-screen bg-[#0B0F19] text-green-200">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="p-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-[#061E1E] p-4 rounded-lg border border-green-500"
              >
                <h3 className="text-green-300">{stat.title}</h3>
                <p className={`text-2xl font-bold mt-1 ${colorMap[stat.color]}`}>
                  {stat.value}
                </p>
                <span
                  className={`text-sm ${
                    stat.change.startsWith("+") ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {stat.change}
                </span>
              </div>
            ))}
          </div>

          {/* Mixed Charts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Recharts Line */}
            <Card title="Sales Over Months (Recharts)">
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={salesData}>
                  <XAxis dataKey="name" stroke="#22c55e" />
                  <YAxis stroke="#22c55e" />
                  <Tooltip />
                  <Line type="monotone" dataKey="sales" stroke="#22c55e" />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            {/* Recharts Bar */}
            <Card title="Website Traffic (Recharts)">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={trafficData}>
                  <XAxis dataKey="name" stroke="#22c55e" />
                  <YAxis stroke="#22c55e" />
                  <Tooltip />
                  <Bar dataKey="visits" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            {/* Recharts Pie */}
            <Card title="Product Categories (Recharts)">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>

            {/* Recharts Radar */}
            <div className="md:col-span-2">
              <Card title="Performance Radar (Recharts)">
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart
                    outerRadius="80%"
                    data={[
                      { subject: "Math", A: 120, B: 110 },
                      { subject: "Science", A: 98, B: 130 },
                      { subject: "English", A: 86, B: 130 },
                      { subject: "History", A: 99, B: 100 },
                      { subject: "Geography", A: 85, B: 90 },
                    ]}
                  >
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" stroke="#22c55e" />
                    <PolarRadiusAxis stroke="#22c55e" />
                    <Radar
                      name="Student A"
                      dataKey="A"
                      stroke="#22c55e"
                      fill="#22c55e"
                      fillOpacity={0.6}
                    />
                    <Radar
                      name="Student B"
                      dataKey="B"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.6}
                    />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </Card>
            </div>

            {/* Chart.js Line */}
            <Card title="Sales Growth (Chart.js)">
              <LineChartJS data={salesDataJS} />
            </Card>

            
          </div>
        </main>
      </div>
    </div>
  );
}
