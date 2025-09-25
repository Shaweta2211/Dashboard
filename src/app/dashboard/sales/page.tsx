"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Line, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";


import Sidebar from "@/app/components/Sidebar";
import Navbar from "@/app/components/Navbar";

import { FiArrowUp } from "react-icons/fi";

// Register ChartJS
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend
);

export default function SalesPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Stats
  const [totalSales] = useState(32981);
  const [totalRevenue] = useState(1432145);
  const [pageViews] = useState(4678);
  const [profit] = useState(645);

  // Charts data
  const salesData = {
    labels: [
      "Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"
    ],
    datasets: [
      {
        label: "Sales",
        data: [100,400,200,500,300,600,700,400,500,300,400,500],
        borderColor: "#00FFA3",
        backgroundColor: "transparent",
        tension: 0.3,
      },
      {
        label: "Profit",
        data: [150,350,250,400,350,500,750,450,400,350,450,400],
        borderColor: "#007BFF",
        backgroundColor: "transparent",
        tension: 0.3,
      },
    ],
  };

  const recentOrdersData = {
    labels: ["Delivered", "Cancelled"],
    datasets: [
      {
        data: [1754, 634],
        backgroundColor: ["#00FFA3", "#FF4C4C"],
      },
    ],
  };

  const visitorsData = {
    labels: [1, 2, 3, 4, 5, 6, 7],
    datasets: [
      {
        label: "Visitors",
        data: [30, 40, 35, 50, 25, 45, 60],
        borderColor: "#00FFA3",
        backgroundColor: "transparent",
        tension: 0.3,
      },
    ],
  };

  const trafficSources = [
    { name: "Organic Search", value: 38 },
    { name: "Email Marketing", value: 29 },
    { name: "Direct Traffic", value: 35 },
    { name: "Social Media", value: 43 },
    { name: "Offline Marketing", value: 59 },
    { name: "Referral", value: 45 },
  ];

  const [todoChecked, setTodoChecked] = useState([true, false]);

  // ✅ Auth check
  useEffect(() => {
    const cookies = document.cookie.split(";").reduce((acc, current) => {
      const [name, value] = current.split("=").map((s) => s.trim());
      acc[name] = value;
      return acc;
    }, {} as Record<string, string>);

    if (!cookies.authToken) {
      router.replace("/login");
    } else setIsAuthenticated(true);
  }, [router]);

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen flex bg-[#0B0F19] text-green-200">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Area */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <Navbar />

        {/* Dashboard Content */}
        <main className="p-6 space-y-6">
          <h2 className="text-3xl font-bold text-green-300 mb-4">
            💰 Sales Dashboard
          </h2>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-[#061E1E] p-4 rounded-lg border border-green-500">
              <p>Total Sales</p>
              <h2 className="text-xl font-bold">{totalSales.toLocaleString()}</h2>
              <span className="text-green-400 text-sm flex items-center">
                <FiArrowUp className="mr-1" />1.2%
              </span>
            </div>
            <div className="bg-[#061E1E] p-4 rounded-lg border border-green-500">
              <p>Total Revenue</p>
              <h2 className="text-xl font-bold">
                ${totalRevenue.toLocaleString()}
              </h2>
            </div>
            <div className="bg-[#061E1E] p-4 rounded-lg border border-green-500">
              <p>Page Views</p>
              <h2 className="text-xl font-bold">{pageViews.toLocaleString()}</h2>
            </div>
            <div className="bg-[#061E1E] p-4 rounded-lg border border-green-500">
              <p>Profit</p>
              <h2 className="text-xl font-bold">${profit.toLocaleString()}</h2>
            </div>
          </div>

          {/* Sales Line Chart */}
          <div className="bg-[#061E1E] p-4 rounded-lg border border-green-500">
            <h3 className="font-bold mb-2">Sales Statistics</h3>
            <Line data={salesData} />
          </div>

          {/* Recent Orders + Visitors + Todo + Traffic */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Recent Orders */}
            <div className="bg-[#061E1E] p-4 rounded-lg border border-green-500">
              <h3 className="font-bold mb-2">Recent Orders</h3>
              <Doughnut data={recentOrdersData} />
              <p className="text-center mt-2 font-bold text-green-300">
                Total: 2388
              </p>
              <div className="flex justify-between mt-2 text-sm">
                <span>Delivered: 1,754</span>
                <span>Cancelled: 634</span>
              </div>
            </div>

            {/* Visitors Report */}
            <div className="bg-[#061E1E] p-4 rounded-lg border border-green-500">
              <h3 className="font-bold mb-2">Visitors Report</h3>
              <Line data={visitorsData} />
            </div>

            {/* Todo List */}
            <div className="bg-[#061E1E] p-4 rounded-lg border border-green-500">
              <h3 className="font-bold mb-2">Todo List</h3>
              <ul className="space-y-1 text-sm">
                <li>
                  <input
                    type="checkbox"
                    className="mr-2"
                    checked={todoChecked[0]}
                    onChange={(e) =>
                      setTodoChecked([e.target.checked, todoChecked[1]])
                    }
                  />{" "}
                  Summarize key findings
                </li>
                <li>
                  <input
                    type="checkbox"
                    className="mr-2"
                    checked={todoChecked[1]}
                    onChange={(e) =>
                      setTodoChecked([todoChecked[0], e.target.checked])
                    }
                  />{" "}
                  Allocate time for tasks
                </li>
              </ul>
            </div>
          </div>

          {/* Traffic Sources */}
          <div className="bg-[#061E1E] p-4 rounded-lg border border-green-500">
            <h3 className="font-bold mb-2">Traffic Sources</h3>
            {trafficSources.map((t, i) => (
              <div key={i} className="mb-2">
                <div className="flex justify-between text-sm mb-1">
                  {t.name}
                  <span>{t.value}%</span>
                </div>
                <div className="w-full h-2 bg-green-900 rounded">
                  <div
                    className="h-2 bg-green-400 rounded"
                    style={{ width: `${t.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Invoices Table */}
          <div className="bg-[#061E1E] p-4 rounded-lg border border-green-500 overflow-x-auto">
            <h3 className="font-bold mb-2">Recent Invoices</h3>
            <table className="min-w-full text-left text-green-200 text-sm">
              <thead>
                <tr>
                  <th className="p-2">Order ID</th>
                  <th className="p-2">Customer</th>
                  <th className="p-2">Quantity</th>
                  <th className="p-2">Price</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">Date</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-2">#1537890</td>
                  <td className="p-2">Ayyon Cowall</td>
                  <td className="p-2">1</td>
                  <td className="p-2">$4320.29</td>
                  <td className="p-2 text-green-400">Shipped</td>
                  <td className="p-2">25 Nov 2022</td>
                </tr>
                <tr>
                  <td className="p-2">#1539078</td>
                  <td className="p-2">Meisha Kerr</td>
                  <td className="p-2">1</td>
                  <td className="p-2">$6745.99</td>
                  <td className="p-2 text-red-400">Cancelled</td>
                  <td className="p-2">29 Nov 2022</td>
                </tr>
                <tr>
                  <td className="p-2">#1539832</td>
                  <td className="p-2">Jessica</td>
                  <td className="p-2">2</td>
                  <td className="p-2">$1176.89</td>
                  <td className="p-2 text-yellow-400">Under Process</td>
                  <td className="p-2">04 Dec 2022</td>
                </tr>
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}
