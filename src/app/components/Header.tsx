// 'use client'

import Link from 'next/link';
import { IoNotifications, IoMenu } from "react-icons/io5";
import { signOut } from "aws-amplify/auth";
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from "next/navigation";
import axios from "axios";

const notificationAPI = axios.create({
  baseURL: "https://66ypeoplob.execute-api.us-east-1.amazonaws.com/dev",
});

export default function Header() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLLIElement | null>(null);

  const [expiredCount, setExpiredCount] = useState(0);
  const [expiringCount, setExpiringCount] = useState(0);

  // Get userId safely in a state
  const [userId, setUserId] = useState<string | null>(null);
  useEffect(() => {
    const id = localStorage.getItem("userId");
    setUserId(id);
  }, []);

  const totalAlerts = expiredCount + expiringCount;

  // Fetch notifications
  const fetchNotificationData = useCallback(async () => {
    if (!userId) return;

    try {
      const response = await notificationAPI.post("/reminder", { userId });
      const data = response.data;
      setExpiredCount(data.expired_count || 0);
      setExpiringCount(data.expiring_count || 0);
    } catch (err) {
      console.error("Notification fetch error:", err);
    }
  }, [userId]);

  // Initial load
  useEffect(() => {
    fetchNotificationData();
  }, [fetchNotificationData]);

  // Re-fetch when foodUpdated event fires
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === "foodUpdated") fetchNotificationData();
    };

    const handleCustom = () => fetchNotificationData();

    window.addEventListener("storage", handleStorage);
    window.addEventListener("foodUpdated", handleCustom);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("foodUpdated", handleCustom);
    };
  }, [fetchNotificationData]);

  // Menu toggle
  const handleClickMenu = () => setIsOpen(prev => !prev);

  // Sign out
  const handleSignOut = async () => {
    try {
      await signOut();
      router.push("/");
    } catch (error) {
      console.error("Error signing out:", error);
      alert("Failed to log out. Please try again.");
    }
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="bg-gradient-to-r bg-amber-900 text-white p-4 flex justify-between items-center shadow-lg">
      <h1 className="text-xl font-bold tracking-wide">Food Tracking App</h1>

      <nav>
        <ul className="flex space-x-6 items-center">

          {/* Notification Icon */}
          <li className="relative">
            <Link href={`/Service/Notification?userId=${userId}`}>
              <div className="relative">
                <IoNotifications className="text-2xl hover:text-amber-300 transition-colors duration-200" />

                {/* Badge */}
                {totalAlerts > 0 && (
                  <span
                    className={`
                      absolute -top-2 -right-2 text-xs font-bold px-2 py-[1px] rounded-full
                      ${expiredCount > 0 ? "bg-red-600" : "bg-orange-500"}
                    `}
                  >
                    {totalAlerts}
                  </span>
                )}
              </div>
            </Link>
          </li>

          {/* Menu Icon */}
          <li className="relative" ref={menuRef}>
            <IoMenu
              className="text-2xl cursor-pointer hover:text-amber-300 transition-colors duration-200"
              onClick={handleClickMenu}
            />
            {isOpen && (
              <div className="absolute right-0 mt-2 w-44 bg-white text-gray-800 rounded-xl shadow-lg border border-gray-100 animate-fadeIn">
                <ul className="flex flex-col py-2">
                  <li>
                    <button
                      onClick={handleSignOut}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-md transition"
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </li>
        </ul>
      </nav>
    </header>
  );
}
