"use client";

import { FiBell, FiSettings } from "react-icons/fi";
import { MdFullscreen, MdFullscreenExit } from "react-icons/md";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const router = useRouter();
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Logout functionality
  const handleLogout = () => {
    document.cookie = "authToken=; path=/; max-age=0";
    localStorage.removeItem("authToken");
    router.replace("/login");
  };

  // Fullscreen toggle
  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Settings click
  const handleSettings = () => {
    router.push("/settings");
  };

  // Profile click
  const handleProfile = () => {
    router.push("/profile");
  };

  return (
    <header className="bg-[#061E1E] border-b border-green-500 h-14 flex items-center px-4 text-green-400">
      {/* Right Side */}
      <div className="flex items-center gap-5 ml-auto">
        {/* Flag */}
        <Image
          src="/images/us_flag.jpg"
          alt="US Flag"
          width={22}
          height={22}
          className="rounded cursor-pointer"
        />

        {/* Fullscreen */}
        {isFullscreen ? (
          <MdFullscreenExit
            size={20}
            className="cursor-pointer hover:text-green-200"
            onClick={handleFullscreen}
          />
        ) : (
          <MdFullscreen
            size={20}
            className="cursor-pointer hover:text-green-200"
            onClick={handleFullscreen}
          />
        )}

        {/* Notifications */}
        <FiBell
          size={20}
          className="cursor-pointer hover:text-green-200"
        />

        {/* Profile */}
        <Image
          src="/images/22.jpg"
          alt="Profile"
          width={26}
          height={26}
          className="rounded-full border border-green-400 cursor-pointer"
          onClick={handleProfile}
        />

        {/* Settings */}
        <FiSettings
          size={20}
          className="cursor-pointer hover:text-green-200"
          onClick={handleSettings}
        />

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
