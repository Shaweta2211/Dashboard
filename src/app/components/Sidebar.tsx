"use client";

import { useState } from "react";
import Link from "next/link";
import { FiMenu, FiChevronDown } from "react-icons/fi";
import { MdDashboard } from "react-icons/md";
import { 
  FaShoppingCart, FaCoins, FaGamepad, FaTrophy, FaUserAlt, FaTasks, FaStore, 
  FaChartBar, FaUsers, FaCommentDots, FaBell, FaLifeRing, FaShieldAlt 
} from "react-icons/fa";

export default function Sidebar() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState<string | null>("Dashboards");
  const [searchQuery, setSearchQuery] = useState("");

  const menus = [
  { name: "Dashboards", icon: <MdDashboard />, path: "/dashboard", sub: ["Gaming", "Sales", "Analystic"] },
  { name: "Ecommerce", icon: <FaShoppingCart />, path: "/ecommerce", sub: [] },
  { name: "Crypto", icon: <FaCoins />, path: "/crypto", sub: [] },
  { name: "NFT", icon: <FaGamepad />, path: "/nft", sub: [] },
  { name: "LeaderBoard", icon: <FaTrophy />, path: "/leaderboard", sub: [] },
  { name: "Player Profiles", icon: <FaUserAlt />, path: "/playerprofile", sub: [] },
  { name: "Match Tracker", icon: <FaTasks />, path: "/matches", sub: [] },
  { name: "Game Library", icon: <FaStore />, path: "/library", sub: [] },
  { name: "Achievements", icon: <FaChartBar />, path: "/achievements", sub: [] },
  { name: "Community", icon: <FaUsers />, path: "/community", sub: [] },
  { name: "Notification", icon: <FaBell />, path: "/notification", sub: [] }, // Bell icon
  { name: "Support", icon: <FaLifeRing />, path: "/support", sub: [] },      // Lifering icon
  { name: "Security", icon: <FaShieldAlt />, path: "/security", sub: [] },   // Shield icon
  { name: "Chat", icon: <FaCommentDots />, path: "/chat", sub: [] },
];

  // Filter menus based on search query
  const filteredMenus = menus
    .map((menu) => {
      const filteredSub = menu.sub.filter(sub =>
        sub.toLowerCase().includes(searchQuery.toLowerCase())
      );

      if (menu.name.toLowerCase().includes(searchQuery.toLowerCase()) || filteredSub.length > 0) {
        return { ...menu, sub: filteredSub };
      }
      return null;
    })
    .filter(Boolean) as typeof menus;

  return (
    <div className={`${sidebarOpen ? "w-64" : "w-20"} bg-[#061E1E] min-h-screen text-green-400 transition-all duration-300 border-r border-green-500`}>
      <div className="flex items-center justify-between p-4">
        <h1 className={`text-2xl font-bold ${!sidebarOpen ? "hidden" : ""}`}>SciFi</h1>
        <FiMenu className="cursor-pointer text-xl" onClick={() => setSidebarOpen(!sidebarOpen)} />
      </div>

      {/* Search Bar */}
      {sidebarOpen && (
        <div className="px-4 py-2">
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-2 py-1  bg-[#0A2A2A] text-green-200 outline-none text-sm border rounded-full"
          />
        </div>
      )}

      <ul className="mt-4">
        {filteredMenus.map((menu, i) => (
          <li key={i} className="px-4 py-2">
            {menu.sub.length === 0 ? (
              <Link
                href={menu.path || "#"}
                className="flex items-center gap-3 hover:bg-green-900/30 p-2 rounded cursor-pointer"
              >
                {menu.icon}
                {sidebarOpen && <span>{menu.name}</span>}
              </Link>
            ) : (
              <>
                {/* Parent menu */}
                <div
                  className="flex justify-between items-center cursor-pointer hover:bg-green-900/30 p-2 rounded"
                  onClick={() =>
                    setActiveMenu(activeMenu === menu.name ? null : menu.name)
                  }
                >
                  <div className="flex items-center gap-3">
                    {menu.icon}
                    {sidebarOpen && <span>{menu.name}</span>}
                  </div>
                  {menu.sub.length > 0 && sidebarOpen && <FiChevronDown />}
                </div>

                {/* Submenus */}
                {(activeMenu === menu.name || searchQuery) && sidebarOpen && (
                  <ul className="pl-10 mt-1 text-green-300 text-sm">
                    {menu.sub.map((subItem, j) => (
                      <li key={j} className="hover:text-green-100 cursor-pointer py-1">
                        <Link href={`${menu.path}/${subItem.toLowerCase()}`}>{subItem}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
