"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/app/components/Navbar";
import Sidebar from "@/app/components/Sidebar";

interface Message {
  id: number;
  sender: "You" | string;
  text: string;
}

const initialMessages: Message[] = [
  { id: 1, sender: "John Doe", text: "Hey!" },
];

const predefinedReplies: Record<string, string> = {
  "hi": "Hello! How's it going?",
  "hello": "Hi there!",
  "how are you": "I'm fine, thank you! How about you?",
  "what's up": "Not much, just gaming. You?",
  "bye": "Goodbye! See you later!",
};

const ChatPage: React.FC = () => {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState<string>("");

  useEffect(() => {
    const cookies = document.cookie.split(";").reduce((acc, current) => {
      const [name, value] = current.split("=");
      acc[name.trim()] = value;
      return acc;
    }, {} as Record<string, string>);

    if (!cookies.authToken) {
      router.push("/login");
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  if (!isAuthenticated) return null;

  const getBotReply = (text: string) => {
    const lowerText = text.toLowerCase();
    for (const key in predefinedReplies) {
      if (lowerText.includes(key)) {
        return predefinedReplies[key];
      }
    }
    return "Sorry, I didn't understand that 😅";
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    // Add your message
    const newMsg: Message = { id: messages.length + 1, sender: "You", text: input };
    setMessages((prev) => [...prev, newMsg]);
    setInput("");

    // Simulate bot reply after 1 second
    setTimeout(() => {
      const botMsg: Message = {
        id: messages.length + 2,
        sender: "John Doe",
        text: getBotReply(input),
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 1000);
  };

  return (
    <div className="flex min-h-screen bg-[#0B0F19] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-8 flex flex-col justify-between">
          <h1 className="text-3xl font-bold mb-4">Chat</h1>

          <div className="flex-1 bg-[#061E1E] rounded-2xl p-4 overflow-y-auto mb-4 space-y-2 border border-green-500">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.sender === "You" ? "justify-end" : "justify-start"
                }`}
              >
                <span
                  className={`px-4 py-2 rounded-lg max-w-xs break-words ${
                    msg.sender === "You"
                      ? "bg-purple-500 text-white"
                      : "bg-green-600 text-white"
                  }`}
                >
                  {msg.sender}: {msg.text}
                </span>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Type a message..."
              className="flex-1 px-4 py-2 rounded-lg bg-[#061E1E] border border-green-500
                         focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button
              className="px-4 py-2 bg-purple-500 rounded-lg hover:bg-purple-600 border border-green-500"
              onClick={sendMessage}
            >
              Send
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ChatPage;
