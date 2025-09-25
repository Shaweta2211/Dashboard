// // "use client";

// // import { useEffect, useState } from "react";
// // import { useRouter } from "next/navigation";
// // import Link from "next/link";
// // import { FiSearch, FiBell, FiSettings, FiMenu, FiChevronDown } from "react-icons/fi";
// // import { MdFullscreen, MdDashboard } from "react-icons/md";
// // import { FaGamepad, FaShoppingCart, FaCoins } from "react-icons/fa";
// // import Image from "next/image";

// // export default function Dashboard() {
// //   const router = useRouter();
// //   const [isAuthenticated, setIsAuthenticated] = useState(false);
// //   const [sidebarOpen, setSidebarOpen] = useState(true);
// //   const [activeMenu, setActiveMenu] = useState<string | null>("Dashboards");

// //   const menus = [
// //     { name: "Dashboards", icon: <MdDashboard />, sub: ["Gaming", "Sales", "Analytics"] },
// //     { name: "Ecommerce", icon: <FaShoppingCart />, sub: [] },
// //     { name: "Crypto", icon: <FaCoins />, sub: [] },
// //     { name: "NFT", icon: <FaGamepad />, sub: [] },
// //   ];

// //   useEffect(() => {
// //     const cookies = document.cookie.split("; ").reduce((acc, current) => {
// //       const [name, value] = current.split("=");
// //       acc[name] = value;
// //       return acc;
// //     }, {} as Record<string, string>);

// //     if (!cookies.authToken) {
// //       router.push("/login");
// //     } else {
// //       setIsAuthenticated(true);
// //     }
// //   }, [router]);

// //   const handleLogout = () => {
// //     document.cookie = "authToken=; path=/; max-age=0";
// //     localStorage.removeItem("authToken");
// //     router.push("/login");
// //   };

// //   if (!isAuthenticated) return null;

// //   return (
// //     <div className="min-h-screen flex bg-[#0A2A2A] text-green-200">
// //       {/* Sidebar */}
// //       <div
// //         className={`${
// //           sidebarOpen ? "w-64" : "w-20"
// //         } bg-[#061E1E] min-h-screen text-green-400 transition-all duration-300 border-r border-green-500`}
// //       >
// //         {/* Sidebar Header */}
// //         <div className="flex items-center justify-between p-4">
// //           <h1 className={`text-2xl font-bold ${!sidebarOpen && "hidden"}`}>SciFi</h1>
// //           <FiMenu
// //             className="cursor-pointer text-xl"
// //             onClick={() => setSidebarOpen(!sidebarOpen)}
// //           />
// //         </div>

// //         {/* Menu Items */}
// //         <ul className="mt-4">
// //           {menus.map((menu, i) => (
// //             <li key={i} className="px-4 py-2">
// //               <div
// //                 className="flex justify-between items-center cursor-pointer hover:bg-green-900/30 p-2 rounded"
// //                 onClick={() =>
// //                   setActiveMenu(activeMenu === menu.name ? null : menu.name)
// //                 }
// //               >
// //                 <div className="flex items-center gap-3">
// //                   {menu.icon}
// //                   {sidebarOpen && <span>{menu.name}</span>}
// //                 </div>
// //                 {menu.sub.length > 0 && sidebarOpen && <FiChevronDown />}
// //               </div>

// //               {/* Submenu */}
// //               {activeMenu === menu.name && menu.sub.length > 0 && sidebarOpen && (
// //                 <ul className="pl-10 mt-1 text-green-300 text-sm">
// //                   {menu.sub.map((subItem, j) => (
// //                     <li
// //                       key={j}
// //                       className="hover:text-green-100 cursor-pointer py-1"
// //                     >
// //                       <Link href={`/dashboard/${subItem.toLowerCase()}`}>
// //                         {subItem}
// //                       </Link>
// //                     </li>
// //                   ))}
// //                 </ul>
// //               )}
// //             </li>
// //           ))}
// //         </ul>
// //       </div>

// //       {/* Main Content Area */}
// //       <div className="flex-1 flex flex-col">
// //         {/* Header */}
// //         <header className="bg-[#061E1E] border-b border-green-500 h-14 flex items-center px-4 text-green-400">
// //           {/* Search Bar */}
// //           <div className="flex items-center bg-[#0A2A2A] rounded px-3 py-1 flex-1 max-w-md">
// //             <FiSearch className="mr-2" />
// //             <input
// //               type="text"
// //               placeholder="Search for results..."
// //               className="bg-transparent outline-none text-sm flex-1 text-green-200"
// //             />
// //           </div>

// //           {/* Right Icons */}
// //           <div className="flex items-center gap-5 ml-auto">
// //             <Image src="/images/us_flag.jpg" alt="US Flag" width={22} height={22} className="rounded" />
// //             <MdFullscreen size={20} className="cursor-pointer hover:text-green-200" />
// //             <FiBell size={20} className="cursor-pointer hover:text-green-200" />
// //             <Image
// //               src="/images/22.jpg"
// //               alt="Profile"
// //               width={26}
// //               height={26}
// //               className="rounded-full border border-green-400 cursor-pointer"
// //             />
// //             <FiSettings size={20} className="cursor-pointer hover:text-green-200" />
// //             <button
// //               onClick={handleLogout}
// //               className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
// //             >
// //               Logout
// //             </button>
// //           </div>
// //         </header>

// //         {/* Main Content */}
// //         <main className="p-4">
// //           {/* This will be replaced by the actual gaming dashboard when routed */}
// //           <h2 className="text-2xl font-bold text-green-300">Welcome to Dashboard</h2>
// //           <p className="mt-2 text-green-400">Select a page from the sidebar.</p>
// //         </main>
// //       </div>
// //     </div>
// //   );
// // }


"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardRedirect() {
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
      router.push("/dashboard/gaming"); // 
    }
  }, [router]);

  if (!isAuthenticated) return null;
  return null;
}
