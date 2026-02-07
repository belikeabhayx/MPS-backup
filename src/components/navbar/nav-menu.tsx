'use client'
import { useState } from "react";
import Link from "next/link";
import { ChevronRight, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

type MenuItem = {
  name: string;
  href?: string;
  key?: string;
  items?: MenuItem[];
};

export default function Navbar() {
  const menus: MenuItem[] = [
    { name: "Home", href: "/" },
    { name: "All products", href: "/category" },
    {
      name: "Around The Engine",
      key: "around",
      items: [
        {
          name: "Hoses And Fittings",
          key: "hoses-fittings",
          items: [
            {
              name: "Exhaust System",
              key: "exhaust-system",
              items: [
                { name: "Exhaust Hoses", href: "/category/exhaust-hoses" },
                { name: "Waterlocks", href: "/category/waterlocks" }
              ]
            },
            {
              name: "Fittings",
              key: "fittings",
            },
            {
              name: "Fuel Hoses",
              key: "fuel-hoses",
            },
            {
              name: "Sea Strainers",
              key: "sea-strainers",
            },
            {
              name: "Water Hoses",
              key: "water-hoses",
            }
          ]
        },
        {
          name: "Power On Board",
          key: "power-board",
          items: [
            { name: "Battery Cable Tags", href: "/category/inverters" },
            { name: "Battery Cables", href: "/category/batteries" },
            { name: "Battery Main Switches", href: "/category/chargers" },
            { name: "Fuses and Fuse Holders", href: "/category/chargers" }
          ]
        }
      ],
    },
    {
      name: "Engine Parts",
      key: "parts",
      items: [
        { name: "Cooling Systems" },
        { name: "Electrical Systems" },
        { name: "Engine Block" },
        { name: "Engine Lubrication System" },
        { name: "Engine Mounts" },
        { name: "Exhaust System" },
        { name: "Fuel System" }
      ],
    },
    {
      name: "Engine Service Parts",
      key: "service",
      items: [
        { name: "Oil Filter" },
        { name: "Fuel Filters" },
        { name: "Air Filters" },
        { name: "Crankcase Ventilation Filters" },
        { name: "Impellers" },
        { name: "Thermostat" },
        { name: "V-Belts" },
        { name: "Service Kits" },
        { name: "Anodes" },
        { name: "Bellows" },
        { name: "Stuffing Box" },
        { name: "Maintenance & Repair Kits" },
        { name: "Oils & Liquids" },
        { name: "Other Maintenance Products" }
      ],
    },
    {
      name: "Engines",
      key: "engines",
      items: [
        { name: "Diesel Engines" },
        { name: "Petrol Engines" }
      ],
    },
    { name: "Contact us", href: "/contact-us" },
    { name: "About us", href: "/about-us" },
  ];

  return (
    <nav className="bg-[#2b3a8f] h-[50px]">
      <div className="mx-auto max-w-7xl px-7 h-full flex items-center">
        <ul className="flex items-center gap-3 text-white text-sm font-medium z-50">
          {menus.map((menu) => (
            <NavNode key={menu.name} item={menu} depth={0} />
          ))}
        </ul>
      </div>
    </nav>
  );
}



function NavNode({ item, depth }: { item: MenuItem; depth: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li
      className={`relative ${depth === 0 ? "h-full flex items-center" : ""}`}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {item.href ? (
        <Link
          href={item.href}
          className={`flex items-center gap-1 transition-colors ${depth > 0
            ? "text-gray-700 hover:bg-gray-50 hover:text-[#2b3a8f] w-full block px-4 py-2 text-sm"
            : "hover:text-gray-200 h-full px-2"
            }`}
        >
          {item.name}
        </Link>
      ) : (
        <div
          className={`flex items-center gap-1 cursor-pointer transition-colors ${depth > 0
            ? "justify-between text-gray-700 hover:bg-gray-50 hover:text-[#2b3a8f] px-4 py-2 w-full text-sm"
            : "hover:text-gray-200 h-full px-2"
            }`}
        >
          {item.name}
          {item.items && (
            <span className="text-xs opacity-70">
              {depth === 0 ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </span>
          )}
        </div>
      )}

      {/* Dropdown */}
      <AnimatePresence>
        {item.items && isOpen && (
          <motion.ul
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className={`absolute mt-4 bg-white shadow-xl border border-gray-100 min-w-[240px] z-50
              ${depth === 0
                ? "left-0 top-full pt-1"
                : "left-full top-0 ml-0 -mt-1"
              }
            `}
          >
            {/* Bridge to prevent closing on gap */}
            <div className="absolute inset-0 -z-10 bg-transparent w-[110%] h-[110%] -left-[5%] -top-[5%]" />

            {item.items.map((subItem) => (
              <NavNode key={subItem.name} item={subItem} depth={depth + 1} />
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}
