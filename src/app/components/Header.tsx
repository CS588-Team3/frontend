'use client'

import Link from 'next/link';
import { IoNotifications, IoMenu } from "react-icons/io5";
import { signOut } from "aws-amplify/auth";
import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLLIElement | null>(null); // attach to <li>

  const handleClickMenu = () => setIsOpen(prev => !prev);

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
          <li>
            <Link href="/notification">
              <IoNotifications className="text-2xl hover:text-amber-300 transition-colors duration-200" />
            </Link>
          </li>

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
