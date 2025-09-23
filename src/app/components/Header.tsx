'use client'

import Link from 'next/link';
import { IoNotifications } from "react-icons/io5";
import { IoMenu } from "react-icons/io5";
import React, { useState } from 'react';




export default function Header() {
  const [isOpenNotification, setIsOpenNotification] = useState(false);
  const handleClickNotificaiton = () => {
    setIsOpen(!isOpenNotification);
  };

  const [isOpen, setIsOpen] = useState(false);
  const handleClickMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="bg-amber-950 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Food Tracking App</h1>
      <nav>
        <ul className="flex space-x-4">
          {/* Notification Icon */}
          <Link href="/notification">
            <IoNotifications style={{ fontSize: '24px', color: '#ffffffff' }} />
          </Link>
          {/* Menu Icon */}
          <div className="relative">
            <IoMenu
              style={{ fontSize: '24px', color: '#ffffffff' }}
              onClick={handleClickMenu} />
            {/* Dropdown Menu */}
            {isOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white text-black rounded-lg shadow-lg">
                <ul className="flex flex-col">
                  <li className="px-4 py-2 hover:bg-gray-200">
                    <Link href="/user">Ingredients</Link>
                  </li>
                  <li className="px-4 py-2 hover:bg-gray-200">
                    <Link href="/recipe">Recipes</Link>
                  </li>
                  <li className="px-4 py-2 hover:bg-gray-200">
                    <Link href="/meal">Meals</Link>
                  </li>
                  <li className="px-4 py-2 hover:bg-gray-200">
                    <button className="w-full text-left">Logout</button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </ul>
      </nav>
    </header>
  );
}