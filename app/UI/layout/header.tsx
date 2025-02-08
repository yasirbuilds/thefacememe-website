"use client";

import clsx from "clsx";
import Link from "next/link";
import { Logo } from "../components/logo";
import Image from "next/image";
import { navigationLinks } from "@/data/navigationData";
import { BiMenu } from "react-icons/bi";
import { useState } from "react";
import { GrClose } from "react-icons/gr";
import { FaTelegram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { socialLinks } from "@/data/socialLinks";

export const Header = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };
  return (
    <header
      className={clsx(
        "fixed top-0 left-0 right-0 flex justify-center w-full transition-transform duration-300 z-50"
      )}
    >
      <div className="mt-3 container mx-3 pt-3 pb-1 px-2 xl:px-8 relative bg-white md:bg-transparent rounded-3xl md:rounded-none">
        <div className="flex items-center justify-between mx-auto">
          <Logo />
          <nav className="xl:flex items-center space-x-8 font-medium hidden text-base border md:bg-white [box-shadow:0_5px_0_0_#000000,0_9px_0_0_#33343641] border-b-[1px] py-4 px-24 rounded-full">
            {navigationLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-black hover:text-gray-500 transition-colors"
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="xl:hidden">
            <button onClick={toggleSidebar}>
              <BiMenu className="text-black text-3xl" />
            </button>
          </div>
        </div>
      </div>
      <div
        className={`fixed top-0 right-0 h-full w-[100vw] bg-white z-50 transform transition-transform duration-500 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between px-4 py-2 mt-2 border-b">
          {/* Close icon */}
          <Logo />
          <button onClick={toggleSidebar}>
            <GrClose className="text-xl text-black font-bold" />
          </button>
        </div>

        {/* Mobile Sidebar Content */}
        <div className="p-4 flex flex-col items-center justify-center">
          <div className="space-y-7 flex flex-col items-center justify-center">
            {navigationLinks.map((menu, index) => (
              <Link key={index} href={menu.href} onClick={toggleSidebar}>
                <div className="text-black text-xl font-medium py-2">
                  {menu.label}
                </div>
              </Link>
            ))}
          </div>
          <div className="flex items-center space-x-6 mt-12">
            {socialLinks.map(({ id, href, icon: Icon }) => (
              <Link key={id} href={href} className="text-black">
                {Icon}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};
