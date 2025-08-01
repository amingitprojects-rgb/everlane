"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useShoppingCartContext } from "@/context/ShoppingCartContext";
import { motion, AnimatePresence } from "framer-motion";
import { useIsLoginContext } from "@/context/IsLogin";
import MegaNewArrivals from "./underMenuItems/MegaNewArrivals";
import MenuItemNewArrivals from "./underMenuItems/MegaNewArrivals";
import MegaMenu from "./underMenuItems/MegaMenu";
import MegaCultFavorites from "./underMenuItems/MegaCultFavorites";
import MegaClothing from "./underMenuItems/MegaClothing";
import MegaLinen from "./underMenuItems/MegaTees";
import MegaDresses from "./underMenuItems/MegaDresses";
import MegaDenim from "./underMenuItems/MegaDenim";
import MegaShoesAccessories from "./underMenuItems/MegaShoesAccessories";
import MegaTees from "./underMenuItems/MegaTees";

function Navbar() {
  const { openCart, cartTotalQty } = useShoppingCartContext();
  const { handleOpenLogin } = useIsLoginContext();
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [isHovering, setIsHovering] = useState(false);

  const navLinks = [
    { title: "Women", href: "/" },
    { title: "Men", href: "/men-shop" },
    { title: "About", href: "/about" },
    { title: "EverWorld Stories", href: "/everWorld" },
  ];

  const underNavLinks = [
    { title: "New Arrivals", href: "" },
    { title: "Cult Favorites", href: "" },
    { title: "Clothing", href: "" },
    { title: "Tees", href: "" },
    { title: "Dresses", href: "" },
    { title: "Denim", href: "" },
    { title: "Shoes & Accessories", href: "" },
  ];

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        dropdownRef.current &&
        target &&
        !dropdownRef.current.contains(target)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleEnter = (menu: string) => {
    setActiveMegaMenu(menu);
    setIsHovering(true);
  };

  const handleLeave = () => {
    setTimeout(() => {
      setIsHovering(false);
    }, 100);
  };

  return (
    <nav className="fixed z-50 w-full bg-white shadow-lg">
      <div className="bg-[#c7a680] text-[#282726] text-sm font-bold p-2 text-center">
        <p className="text-xs">
          Happy New Gear: Fresh new activewear styles designed for every move.
        </p>
      </div>

      <div className="grid grid-cols-3 items-center border-b border-gray-300 py-2 px-12">
        <div className="hidden lg:flex gap-2">
          {navLinks.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className={`text-sm p-4 rounded-2xl hover:bg-[#f5f4f4] ${
                pathname === item.href ? "bg-[#f5f4f4]" : ""
              }`}
            >
              {item.title}
            </Link>
          ))}
        </div>

        {/* ===== Mobile Hamburger ===== */}
        <div className="lg:hidden flex justify-start">
          <button onClick={() => setMobileMenuOpen(true)}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              stroke="#000"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          </button>
        </div>

        {/* ===== Logo ===== */}
        <div className="text-center">
          <Link href="/">
            <h1 className="text-3xl font-thin">Everlane</h1>
          </Link>
        </div>

        {/* ===== Right Nav ===== */}
        <div className="flex justify-end items-center gap-2">
          <Link
            href="/"
            className="hidden lg:block p-4 hover:bg-[#f5f4f4] rounded-2xl"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
            >
              <path
                fill="#000"
                d="M9.5 16q-2.725 0-4.612-1.888T3 9.5t1.888-4.612T9.5 3t4.613 1.888T16 9.5q0 1.1-.35 2.075T14.7 13.3l5.6 5.6q.275.275.275.7t-.275.7t-.7.275t-.7-.275l-5.6-5.6q-.75.6-1.725.95T9.5 16m0-2q1.875 0 3.188-1.312T14 9.5t-1.312-3.187T9.5 5T6.313 6.313T5 9.5t1.313 3.188T9.5 14"
              />
            </svg>
          </Link>

          {/* Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen((prev) => !prev)}
              className="p-4 hover:bg-[#f5f4f4] rounded-2xl hidden lg:block"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                stroke="#000"
                fill="none"
                strokeWidth="2"
              >
                <path d="M12 12c2.21 0 4 -1.79 4 -4s-1.79 -4 -4 -4 -4 1.79 -4 4 1.79 4 4 4z" />
                <path d="M4 21v-1c0-3.31 2.69-6 6-6h4c3.31 0 6 2.69 6 6v1" />
              </svg>
            </button>
            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  ref={dropdownRef}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-56 bg-white shadow-xl z-50 rounded-md overflow-hidden"
                >
                  <div className="flex flex-col text-sm">
                    <span className="uppercase px-4 py-2 font-semibold">
                      WELCOME
                    </span>
                    <button
                      onClick={handleOpenLogin}
                      className="uppercase px-4 py-2 hover:bg-gray-100 text-xs text-left"
                    >
                      LOG IN
                    </button>
                    <button className="uppercase px-4 py-2 hover:bg-gray-100 text-xs text-left">
                      SIGN UP
                    </button>
                    <button className="uppercase px-4 py-2 hover:bg-gray-100 text-xs text-left">
                      HELP CENTER
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ===== Cart ===== */}
          <button
            onClick={openCart}
            className="p-4 hover:bg-[#f5f4f4] rounded-2xl relative"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
            >
              <path
                fill="#000"
                d="M7 22q-.825 0-1.412-.587T5 20t.588-1.412T7 18t1.413.588T9 20t-.587 1.413T7 22m10 0q-.825 0-1.412-.587T15 20t.588-1.412T17 18t1.413.588T19 20t-.587 1.413T17 22M5.2 4h14.75q.575 0 .875.513t.025 1.037l-3.55 6.4q-.275.5-.737.775T15.55 13H8.1L7 15h11q.425 0 .713.288T19 16t-.288.713T18 17H7q-1.125 0-1.7-.987t-.05-1.963L6.6 11.6L3 4H2q-.425 0-.712-.288T1 3t.288-.712T2 2h1.625q.275 0 .525.15t.375.425z"
              />
            </svg>
            {cartTotalQty > 0 && (
              <span className="absolute top-2 right-2 w-4 h-4 bg-red-600 text-white text-xs flex items-center justify-center rounded-full">
                {cartTotalQty}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* ===== Under Nav ===== */}
      <div className="relative">
        <ul className="hidden lg:flex justify-center py-4 text-xs gap-6 text-gray-700 z-50 relative">
          {underNavLinks.map((item) => (
            <li
              key={item.title}
              onMouseEnter={() => handleEnter(item.title)}
              onMouseLeave={handleLeave}
              className="relative"
            >
              <span
                className={`cursor-pointer px-2 py-2 hover:text-black ${
                  pathname === item.href ? "text-black font-semibold" : ""
                }`}
              >
                {item.title}
              </span>
            </li>
          ))}
        </ul>

        <MegaMenu
          isOpen={!!activeMegaMenu}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => {
            setIsHovering(false);
            setActiveMegaMenu(null);
          }}
        >
          {activeMegaMenu === "New Arrivals" && <MenuItemNewArrivals />}
          {activeMegaMenu === "Cult Favorites" && <MegaCultFavorites />}
          {activeMegaMenu === "Clothing" && <MegaClothing />}
          {activeMegaMenu === "Tees" && <MegaTees />}
          {activeMegaMenu === "Dresses" && <MegaDresses />}
          {activeMegaMenu === "Denim" && <MegaDenim />}
          {activeMegaMenu === "Shoes & Accessories" && <MegaShoesAccessories />}
        </MegaMenu>
      </div>

      {/* ===== Mobile Sidebar ===== */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 w-[90%] h-full bg-white shadow-2xl z-50 p-6"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Menu</h2>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="#000"
                    d="m12 13.4l-4.9 4.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7l4.9-4.9l-4.9-4.9q-.275-.275-.275-.7t.275-.7t.7-.275t.7.275l4.9 4.9l4.9-4.9q.275-.275.7-.275t.7.275t.275.7t-.275.7L13.4 12l4.9 4.9q.275.275.275.7t-.275.7t-.7.275t-.7-.275z"
                  />
                </svg>
              </button>
            </div>
            <nav className="flex flex-col gap-4">
              <input
                type="search"
                placeholder="Search"
                className="px-2 py-3 bg-gray-100 rounded-2xl text-xs outline-none focus:none"
              />
              {navLinks.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  className={`text-sm p-3 text-gray-800 rounded-md ${
                    pathname === link.href ? "bg-[#f5f4f4]" : ""
                  }`}
                >
                  {link.title}
                </Link>
              ))}
            </nav>
            <button onClick={handleOpenLogin} className="text-sm p-3 text-green-800 rounded-md">Log In</button>
          </motion.aside>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;
