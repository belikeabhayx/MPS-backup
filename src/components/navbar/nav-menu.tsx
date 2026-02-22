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
    // Around The Engine
    {
      name: "Around The Engine",
      key: "around",
      href: "/product-category/around-the-engine",
      items: [
        // Hoses And Fittings
        {
          name: "Hoses And Fittings",
          key: "hoses-fittings",
          href: "/product-category/around-the-engine/hoses-and-fittings",
          items: [
            // Exhaust System
            {
              name: "Exhaust System",
              key: "exhaust-system",
              href: "/product-category/around-the-engine/hoses-and-fittings/exhaust-systems-hoses-and-fittings",
              items: [
                {
                  name: "Exhaust Hoses",
                  href: "/product-category/around-the-engine/hoses-and-fittings/exhaust-systems-hoses-and-fittings/exhaust-hoses"
                },
                {
                  name: "Waterlocks",
                  href: "/product-category/around-the-engine/hoses-and-fittings/exhaust-systems-hoses-and-fittings/waterlocks"
                }
              ]
            },
            {
              name: "Fittings",
              key: "fittings",
              href: "/product-category/around-the-engine/hoses-and-fittings/fittings"
            },
            {
              name: "Fuel Hoses",
              key: "fuel-hoses",
              href: "/product-category/around-the-engine/hoses-and-fittings/fuel-hoses"
            },
            {
              name: "Sea Strainers",
              key: "sea-strainers",
              href: "/product-category/around-the-engine/hoses-and-fittings/sea-strainers"
            },
            {
              name: "Water Hoses",
              key: "water-hoses",
              href: "/product-category/around-the-engine/hoses-and-fittings/water-hoses"
            }
          ]
        },
        // Power On Board
        {
          name: "Power On Board",
          key: "power-board",
          href: "/product-category/around-the-engine/power-on-board",
          items: [
            { name: "Battery Cable Tags", href: "/product-category/around-the-engine/power-on-board/battery-cable-tags" },
            { name: "Battery Cables", href: "/product-category/around-the-engine/power-on-board/battery-cables" },
            { name: "Battery Main Switches", href: "/product-category/around-the-engine/power-on-board/battery-main-switches" },
            { name: "Fuses and Fuse Holders", href: "/product-category/around-the-engine/power-on-board/fuses-and-fuse-holders" }
          ]
        }
      ],
    },
    // Engine Parts
    {
      name: "Engine Parts",
      key: "parts",
      href: "/product-category/engine-parts",
      items: [
        // Cooling Systems
        {
          name: "Cooling Systems",
          href: "/product-category/engine-parts/cooling-systems",
          key: "cooling-systems",
          items: [
            {
              name: "Circulation Pumps",
              href: "/product-category/engine-parts/cooling-systems/circulation-pumps", key: "water-hoses"
            },
            {
              name: "Heat Exchangers & Aftercoolers",
              href: "/product-category/engine-parts/cooling-systems/heat-exchangers-aftercoolers",
              key: "water-hoses"
            },
            {
              name: "Water Pipes & Hoses",
              href: "/product-category/engine-parts/cooling-systems/water-pipes-hoses", key: "water-hoses"
            },
            {
              name: "Water Pumps",
              href: "/product-category/engine-parts/cooling-systems/water-pumps",
              key: "water-hoses"
            },
            // Electrical Systems
            {
              name: "Electrical Systems",
              href: "/product-category/engine-parts/electrical-systems",
              key: "electrical-systems",
              items: [
                {
                  name: "Alternators",
                  href: "/product-category/engine-parts/electrical-systems/alternators",
                  key: "electrical-systems"
                },
                {
                  name: "Control Units (EVC,MDI,ECU'S)",
                  href: "/product-category/engine-parts/electrical-systems/control-units-evc-mdi-ecus",
                  key: "electrical-systems"
                },
                {
                  name: "Instrument Panels & Displays",
                  href: "/product-category/engine-parts/electrical-systems/instrument-panels-displays",
                  key: "electrical-systems"
                },
                {
                  name: "Sensors (Temperature, Pressure, Position, etc)",
                  href: "/product-category/engine-parts/electrical-systems/sensors-temperature-pressure-position-etc",
                  key: "electrical-systems"
                },
                {
                  name: "Starter Motors",
                  href: "/product-category/engine-parts/electrical-systems/starter-motors",
                  key: "electrical-systems"
                },
                {
                  name: "Wiring Harnesses",
                  href: "/product-category/engine-parts/electrical-systems/wiring-harnesses",
                  key: "electrical-systems"
                },
              ]
            },
            // Engine Block
            {
              name: "Engine Block",
              href: "/product-category/engine-parts/engine-block",
              key: "engine-block",
              items: [
                {
                  name: "Crankshafts & Camshafts",
                  href: "/product-category/engine-parts/engine-block/crankshafts-camshafts",
                  key: "engine-block"
                },
                {
                  name: "Cylinder Heads",
                  href: "/product-category/engine-parts/engine-block/cylinder-heads",
                  key: "engine-block"
                },
                {
                  name: "Flywheels & Flywheel Housings",
                  href: "/product-category/engine-parts/engine-block/flywheels-flywheel-housings",
                  key: "engine-block"
                },
                {
                  name: "Pistons & Connecting Rods",
                  href: "/product-category/engine-parts/engine-block/pistons-connecting-rods",
                  key: "engine-block"
                },
                {
                  name: "Valve Covers & Oil Sumps",
                  href: "/product-category/engine-parts/engine-block/valve-covers-oil-sumps",
                  key: "engine-block"
                },
                {
                  name: "Valves & accessories",
                  href: "/product-category/engine-parts/engine-block/valves-accessories",
                  key: "engine-block"
                },
              ]
            },
            // Engine Lubrication System
            {
              name: "Engine Lubrication System",
              href: "/product-category/engine-parts/engine-lubrication-system",
              key: "engine-lubrication-system",
              items: [
                {
                  name: "Oil Lines & Accessories",
                  href: "/product-category/engine-parts/engine-lubrication-system/oil-lines-accessories",
                  key: "engine-lubrication-system"
                },
                {
                  name: "Oil Pumps",
                  href: "/product-category/engine-parts/engine-lubrication-system/oil-pumps",
                  key: "engine-lubrication-system"
                }
              ]
            },
            // Engine Mounts
            {
              name: "Engine Mounts",
              href: "/product-category/engine-parts/engine-mounts-engine-blocks-parts",
              key: "engine-mounts"
            },
            // Exhaust Systems
            {
              name: "Exhaust Systems",
              href: "/product-category/engine-parts/exhaust-systems",
              key: "exhaust-systems",
              items: [
                {
                  name: "Exhaust Elbows",
                  href: "/product-category/engine-parts/exhaust-systems/exhaust-elbows",
                  key: "exhaust-elbows"
                },
                {
                  name: "Exhaust Manifolds",
                  href: "/product-category/engine-parts/exhaust-systems/exhaust-manifolds",
                  key: "exhaust-manifolds"
                }
              ]
            },
            // Fuel Systems
            {
              name: "Fuel Systems",
              href: "/product-category/engine-parts/fuel-systems",
              key: "engine-mounts",
              items: [
                {
                  name: "Fuel Feed Pumps",
                  href: "/product-category/engine-parts/fuel-systems/fuel-feed-pumps",
                  key: "exhaust-elbows"
                },
                {
                  name: "Fuel Filter Housings",
                  href: "/product-category/engine-parts/fuel-systems/fuel-filter-housings",
                  key: "exhaust-manifolds"
                },
                {
                  name: "Fuel Lines",
                  href: "/product-category/engine-parts/fuel-systems/fuel-lines",
                  key: "exhaust-manifolds"
                },
                {
                  name: "Injection Pumps",
                  href: "/product-category/engine-parts/fuel-systems/injection-pumps",
                  key: "exhaust-manifolds"
                },
                {
                  name: "Injectors",
                  href: "/product-category/engine-parts/fuel-systems/injectors",
                  key: "exhaust-manifolds"
                }
              ]
            },
          ]
        },
        // Electrical Systems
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
        // Engine Block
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
    // Engine Service Parts
    {
      name: "Engine Service Parts",
      key: "service",
      href: "/product-category/engine-service-parts",
      items: [
        { name: "Oil Filter", href: "/product-category/engine-service-parts/oil-filters", key: "oil-filters" },
        { name: "Fuel Filters", href: "/product-category/engine-service-parts/fuel-filters", key: "fuel-filters" },
        { name: "Air Filters", href: "/product-category/engine-service-parts/air-filters", key: "air-filters" },
        { name: "Crankcase Ventilation Filters", href: "/product-category/engine-service-parts/crankcase-ventilation-filters", key: "crankcase-ventilation-filters" },
        { name: "Impellers", href: "/product-category/engine-service-parts/impellers", key: "impellers" },
        { name: "Thermostat", href: "/product-category/engine-service-parts/thermostats", key: "thermostat" },
        { name: "V-Belts", href: "/product-category/engine-service-parts/v-belts", key: "v-belts" },
        { name: "Service Kits", href: "/product-category/engine-service-parts/service-kits", key: "service-kits" },
        { name: "Anodes", href: "/product-category/engine-service-parts/anodes-engine-service-parts", key: "anodes" },
        { name: "Bellows", href: "/product-category/engine-service-parts/bellows", key: "bellows" },
        { name: "Stuffing Box", href: "/product-category/engine-service-parts/stuffing-box", key: "stuffing-box" },

        // Maintenance & Repair Kits
        {
          name: "Maintenance & Repair Kits", href: "/product-category/maintenance-repair-kits", key: "maintenance-repair-kits", items: [
            { name: "Engine Gaskets", href: "/product-category/maintenance-repair-kits", key: "maintenance-repair-kits" },
            { name: "Saildrive Repair Kits", href: "/product-category/maintenance-repair-kits", key: "maintenance-repair-kits" },
            { name: "Water Pump Parts", href: "/product-category/maintenance-repair-kits", key: "maintenance-repair-kits" },
          ]
        },

        // Oils & Liquids
        {
          name: "Oils & Liquids", href: "/product-category/engine-service-parts/oils-liquids", key: "oils-liquids",
          items: [
            { name: "Additives & Miscellaneous", href: "/product-category/engine-service-parts/oils-liquids/additives-miscellaneous", key: "additives-miscellaneous" },
            { name: "Coolant", href: "/product-category/engine-service-parts/oils-liquids/coolant-oils-liquids", key: "coolant-oils-liquids" },
            { name: "Oil", href: "/product-category/engine-service-parts/oils-liquids/oil", key: "oil" },
            { name: "Transmission Oil", href: "/product-category/engine-service-parts/oils-liquids/transmission-oil", key: "transmission-oil" },
          ]
        },

        // Other Maintenance Products
        {
          name: "Other Maintenance Products", href: "/product-category/engine-service-parts/other-maintenance-products", key: "other-maintenance-products",
          items: [
            { name: "Sealants, Lubricant & Paint", href: "/product-category/engine-service-parts/other-maintenance-products/sealants-lubricant-paint", key: "sealants-lubricant-paint" }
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
