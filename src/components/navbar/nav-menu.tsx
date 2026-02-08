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
    { name: "All products", href: "/product-category" },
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
                { name: "Exhaust Hoses", href: "/product-category/exhaust-hoses" },
                { name: "Waterlocks", href: "/product-category/waterlocks" }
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
            { name: "Battery Cable Tags", href: "/product-category/inverters" },
            { name: "Battery Cables", href: "/product-category/batteries" },
            { name: "Battery Main Switches", href: "/product-category/chargers" },
            { name: "Fuses and Fuse Holders", href: "/product-category/chargers" }
          ]
        }
      ],
    },
    {
      name: "Engine Parts",
      key: "parts",
      items: [
        {
          name: "Cooling Systems",
          href: "/product-category/cooling-systems",
          key: "cooling-systems",
          items: [
            { name: "Circulation Pumps", href: "/product-category/water-hoses", key: "water-hoses" },
            { name: "Heat Exchangers & Aftercoolers", href: "/product-category/water-hoses", key: "water-hoses" },
            { name: "Water Pipes & Hoses", href: "/product-category/water-hoses", key: "water-hoses" },
            { name: "Water Pumps", href: "/product-category/water-hoses", key: "water-hoses" },
            { name: "Electrical Systems", href: "/product-category/electrical-systems", key: "electrical-systems" },
            { name: "Engine Block", href: "/product-category/engine-block", key: "engine-block" },
            { name: "Engine Lubrication System", href: "/product-category/engine-lubrication-system", key: "engine-lubrication-system" },
            { name: "Engine Mounts", href: "/product-category/engine-mounts", key: "engine-mounts" },
            { name: "Exhaust Systems", href: "/product-category/engine-mounts", key: "engine-mounts" },
            { name: "Fuel Systems", href: "/product-category/engine-mounts", key: "engine-mounts" },
          ]
        },
        {
          name: "Electrical Systems",
          href: "/product-category/electrical-systems",
          key: "electrical-systems",
          items: [
            { name: "Alternators", href: "/product-category/electrical-systems", key: "electrical-systems" },
            { name: "Control Units (EVC, MDI,ECU'S)", href: "/product-category/electrical-systems", key: "electrical-systems" },
            { name: "Instrument Panels & Displays", href: "/product-category/electrical-systems", key: "electrical-systems" },
            { name: "Sensors (Temperature, Pressure, Level, Flow, etc)", href: "/product-category/electrical-systems", key: "electrical-systems" },
            { name: "Starter Motors", href: "/product-category/electrical-systems", key: "electrical-systems" },
            { name: "Wiring Harnesses", href: "/product-category/electrical-systems", key: "electrical-systems" },
          ]
        },
        {
          name: "Engine Block", href: "/product-category/engine-block", key: "engine-block",
          items: [
            { name: "Crankshafts & Camshafts", href: "/product-category/electrical-systems", key: "electrical-systems" },
            { name: "Cylinder Heads", href: "/product-category/electrical-systems", key: "electrical-systems" },
            { name: "Flywheels & Flywheel Housings", href: "/product-category/electrical-systems", key: "electrical-systems" },
            { name: "Pistons & Connecting Rods", href: "/product-category/electrical-systems", key: "electrical-systems" },
            { name: "Valve Covers & Oil Sumps", href: "/product-category/electrical-systems", key: "electrical-systems" },
            { name: "Valves & Accessories", href: "/product-category/electrical-systems", key: "electrical-systems" },
          ]
        },
        { name: "Engine Lubrication System", href: "/product-category/engine-lubrication-system", key: "engine-lubrication-system" },
        { name: "Engine Mounts", href: "/product-category/engine-mounts", key: "engine-mounts" },
        { name: "Exhaust System", href: "/product-category/exhaust-system", key: "exhaust-system" },
        { name: "Fuel System" }
      ],
    },
    {
      name: "Engine Service Parts",
      key: "service",
      href: "/product-category/engine-service-parts",
      items: [
        { name: "Oil Filter", href: "/product-category/oil-filter", key: "oil-filters" },
        { name: "Fuel Filters", href: "/product-category/fuel-filters", key: "fuel-filters" },
        { name: "Air Filters", href: "/product-category/air-filters", key: "air-filters" },
        { name: "Crankcase Ventilation Filters", href: "/product-category/crankcase-ventilation-filters", key: "crankcase-ventilation-filters" },
        { name: "Impellers", href: "/product-category/impellers", key: "impellers" },
        { name: "Thermostat", href: "/product-category/thermostats", key: "thermostat" },
        { name: "V-Belts", href: "/product-category/v-belts", key: "v-belts" },
        { name: "Service Kits", href: "/product-category/service-kits", key: "service-kits" },
        { name: "Anodes", href: "/product-category/anodes", key: "anodes" },
        { name: "Bellows", href: "/product-category/bellows", key: "bellows" },
        { name: "Stuffing Box", href: "/product-category/stuffing-box", key: "stuffing-box" },
        {
          name: "Maintenance & Repair Kits", href: "/product-category/maintenance-repair-kits", key: "maintenance-repair-kits", items: [
            { name: "Engine Gaskets", href: "/product-category/maintenance-repair-kits", key: "maintenance-repair-kits" },
            { name: "Saildrive Repair Kits", href: "/product-category/maintenance-repair-kits", key: "maintenance-repair-kits" },
            { name: "Water Pump Parts", href: "/product-category/maintenance-repair-kits", key: "maintenance-repair-kits" },
          ]
        },
        {
          name: "Oils & Liquids", href: "/product-category/oils-liquids", key: "oils-liquids", items: [
            { name: "Additives & Miscellaneous", href: "/product-category/oils-liquids", key: "oils-liquids" },
            { name: "Coolant", href: "/product-category/oils-liquids", key: "oils-liquids" },
            { name: "Oil", href: "/product-category/oils-liquids", key: "oils-liquids" },
            { name: "Transmission Oil", href: "/product-category/oils-liquids", key: "oils-liquids" },
          ]
        },
        {
          name: "Other Maintenance Products", href: "/product-category/other-maintenance-products", key: "other-maintenance-products", items: [
            { name: "Sealants, Lubricant & Paint", href: "/product-category/oils-liquids", key: "oils-liquids" }
          ]
        }
      ],
    },
    {
      name: "Engines", href: "/product-category/engines",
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
