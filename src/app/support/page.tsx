"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

interface Ticket {
  id: number;
  subject: string;
  message: string;
  status: "open" | "closed" | "pending";
  createdAt: string;
}

export default function SupportPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [tickets, setTickets] = useState<Ticket[]>([
    {
      id: 1,
      subject: "Login Issue",
      message: "I cannot log in to my account.",
      status: "open",
      createdAt: "2025-10-07 10:30 AM",
    },
    {
      id: 2,
      subject: "Payment Failed",
      message: "Payment not going through for subscription.",
      status: "pending",
      createdAt: "2025-10-06 05:20 PM",
    },
  ]);

  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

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

  const submitTicket = () => {
    if (!subject || !message) return;
    const newTicket: Ticket = {
      id: tickets.length + 1,
      subject,
      message,
      status: "open",
      createdAt: new Date().toLocaleString(),
    };
    setTickets([newTicket, ...tickets]);
    setSubject("");
    setMessage("");
  };

  const statusColor = (status: Ticket["status"]) => {
    switch (status) {
      case "open":
        return "bg-green-500";
      case "pending":
        return "bg-yellow-500";
      case "closed":
        return "bg-gray-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0B0F19] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />

        {/* Page Content */}
        <div className="flex-1 p-8 overflow-y-auto">
          <h1 className="text-2xl font-bold text-green-400 mb-6">Support</h1>

          {/* Support Form */}
          <div className="bg-[#061E1E] p-6 rounded-2xl mb-8 border border-green-700 shadow-md">
            <h2 className="text-lg font-semibold text-green-300 mb-4">Submit a Ticket</h2>
            <div className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="px-4 py-2 rounded-lg bg-[#0A2A2A] border border-green-600 focus:outline-none focus:border-green-400 text-white"
              />
              <textarea
                placeholder="Describe your issue"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="px-4 py-2 rounded-lg bg-[#0A2A2A] border border-green-600 focus:outline-none focus:border-green-400 text-white resize-none h-32"
              />
              <button
                onClick={submitTicket}
                className="bg-green-700 hover:bg-green-800 px-4 py-2 rounded-lg font-semibold"
              >
                Submit Ticket
              </button>
            </div>
          </div>

          {/* Recent Tickets */}
          <div className="bg-[#061E1E] p-6 rounded-2xl border border-green-700 shadow-md">
            <h2 className="text-lg font-semibold text-green-300 mb-4">Recent Tickets</h2>
            {tickets.length === 0 ? (
              <p className="text-green-300">No tickets submitted yet.</p>
            ) : (
              <ul className="space-y-4">
                {tickets.map((ticket) => (
                  <li
                    key={ticket.id}
                    className="p-4 bg-[#0B2828] rounded-xl border border-green-600 flex justify-between items-center"
                  >
                    <div>
                      <h3 className="font-semibold text-green-300">{ticket.subject}</h3>
                      <p className="text-green-100 text-sm">{ticket.message}</p>
                      <span className="text-xs text-green-500 mt-1 block">
                        {ticket.createdAt}
                      </span>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor(ticket.status)}`}
                    >
                      {ticket.status.toUpperCase()}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
