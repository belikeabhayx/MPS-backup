'use client'
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState<string | null>(null);

  const menus = [
    { name: "Home", href: "/" },
    { name: "All products", href: "/category" },
    {
      name: "Around the engine",
      key: "around",
      items: ["Filters", "Belts", "Hoses"],
    },
    {
      name: "Engine Parts",
      key: "parts",
      items: ["Pistons", "Valves", "Gaskets"],
    },
    {
      name: "Engine Service Parts",
      key: "service",
      items: ["Oil Filter", "Air Filter"],
    },
    {
      name: "Engines",
      key: "engines",
      items: ["Diesel Engines", "Petrol Engines"],
    },
    { name: "Contact us", href: "/contact-us" },
    { name: "About us", href: "/about-us" },
  ];

  return (
    <nav className="bg-[#2b3a8f] h-[50px]">
      <div className="mx-auto max-w-7xl px-9 h-full flex items-center">
        <ul className="flex items-center gap-7 text-white text-sm font-medium">
          {menus.map((menu) => (
            <li
              key={menu.name}
              className="relative py-2 cursor-pointer"
              onMouseEnter={() => menu.key && setOpen(menu.key)}
              onMouseLeave={() => setOpen(null)}
            >
              {menu.href ? (
                <Link href={menu.href} className="flex items-center gap-1">
                  {menu.name}
                </Link>
              ) : (
                <div className="flex items-center gap-1">
                  {menu.name}
                  {menu.items && <span className="text-xs">▾</span>}
                </div>
              )}

              {/* Dropdown */}
              {menu.items && open === menu.key && (
                <ul className="absolute left-0 top-full mt-1 w-48 bg-white text-gray-800 shadow-lg rounded-md overflow-hidden h-[100px]">
                  {menu.items.map((item) => (
                    <li
                      key={item}
                      className="px-4 py-1 text-sm hover:bg-gray-100"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
