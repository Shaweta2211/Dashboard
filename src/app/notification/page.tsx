"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FaBell, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  type: "success" | "warning" | "info";
  read: boolean;
}

export default function NotificationsPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      title: "Payment Successful",
      message: "Your monthly subscription has been renewed successfully.",
      time: "2 hours ago",
      type: "success",
      read: false,
    },
    {
      id: 2,
      title: "Server Maintenance",
      message: "Scheduled maintenance will occur tomorrow at 2:00 AM.",
      time: "5 hours ago",
      type: "warning",
      read: false,
    },
    {
      id: 3,
      title: "New Message from Admin",
      message: "You’ve received an important message regarding your account.",
      time: "1 day ago",
      type: "info",
      read: true,
    },
  ]);

  // Authentication check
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
    }
  }, [router]);

  if (!isAuthenticated) return null;

  const markAsRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const clearAll = () => setNotifications([]);

  return (
    <div className="flex min-h-screen bg-[#0B0F19] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />

        {/* Notification Section */}
        <div className="flex-1 p-8 overflow-y-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-6 border-b border-green-600 pb-3">
            <h1 className="text-2xl font-bold flex items-center gap-2 text-green-400">
              <FaBell /> Notifications
            </h1>
            {notifications.length > 0 && (
              <button
                onClick={clearAll}
                className="bg-green-700 hover:bg-green-800 px-4 py-2 rounded text-sm font-semibold text-white"
              >
                Clear All
              </button>
            )}
          </div>

          {/* Notifications List */}
          {notifications.length === 0 ? (
            <div className="text-center text-green-300 py-20 bg-[#0A2A2A] rounded-2xl border border-green-700">
              <FaBell className="text-5xl mx-auto mb-4 text-green-500" />
              <p>No new notifications 🎉</p>
            </div>
          ) : (
            <div className="space-y-4">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className={`flex justify-between items-start p-4 rounded-2xl border shadow-md transition ${
                    n.read
                      ? "bg-[#081F1F] border-green-800 opacity-70"
                      : "bg-[#0B2828] border-green-600"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {n.type === "success" && (
                      <FaCheckCircle className="text-green-500 text-xl mt-1" />
                    )}
                    {n.type === "warning" && (
                      <FaExclamationCircle className="text-yellow-500 text-xl mt-1" />
                    )}
                    {n.type === "info" && (
                      <FaBell className="text-blue-400 text-xl mt-1" />
                    )}

                    <div>
                      <h3 className="font-semibold text-green-300">{n.title}</h3>
                      <p className="text-green-100 text-sm">{n.message}</p>
                      <span className="text-xs text-green-500 mt-1 block">
                        {n.time}
                      </span>
                    </div>
                  </div>

                  {!n.read && (
                    <button
                      onClick={() => markAsRead(n.id)}
                      className="text-xs bg-green-700 hover:bg-green-800 px-3 py-1 rounded-full font-semibold"
                    >
                      Mark as read
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
