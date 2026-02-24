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
                  key: "exhaust-hoses",
                  href: "/product-category/around-the-engine/hoses-and-fittings/exhaust-systems-hoses-and-fittings/exhaust-hoses"
                },
                {
                  name: "Waterlocks",
                  key: "waterlocks",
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
            { name: "Battery Cable Tags", key: "battery-cable-tags", href: "/product-category/around-the-engine/power-on-board/battery-cable-tags" },
            { name: "Battery Cables", key: "battery-cables", href: "/product-category/around-the-engine/power-on-board/battery-cables" },
            { name: "Battery Main Switches", key: "battery-main-switches", href: "/product-category/around-the-engine/power-on-board/battery-main-switches" },
            { name: "Fuses and Fuse Holders", key: "fuses-and-fuse-holders", href: "/product-category/around-the-engine/power-on-board/fuses-and-fuse-holders" }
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
              key: "circulation-pumps",
              href: "/product-category/engine-parts/cooling-systems/circulation-pumps"
            },
            {
              name: "Heat Exchangers & Aftercoolers",
              key: "heat-exchangers-aftercoolers",
              href: "/product-category/engine-parts/cooling-systems/heat-exchangers-aftercoolers"
            },
            {
              name: "Water Pipes & Hoses",
              key: "water-pipes-hoses",
              href: "/product-category/engine-parts/cooling-systems/water-pipes-hoses"
            },
            {
              name: "Water Pumps",
              key: "water-pumps",
              href: "/product-category/engine-parts/cooling-systems/water-pumps"
            }
          ]
        },
        // Electrical Systems
        {
          name: "Electrical Systems",
          href: "/product-category/engine-parts/electrical-systems",
          key: "engine-parts-electrical-systems",
          items: [
            {
              name: "Alternators",
              key: "alternators",
              href: "/product-category/engine-parts/electrical-systems/alternators"
            },
            {
              name: "Control Units (EVC,MDI,ECU'S)",
              key: "control-units",
              href: "/product-category/engine-parts/electrical-systems/control-units-evc-mdi-ecus"
            },
            {
              name: "Instrument Panels & Displays",
              key: "instrument-panels-displays",
              href: "/product-category/engine-parts/electrical-systems/instrument-panels-displays"
            },
            {
              name: "Sensors (Temperature, Pressure, Position, etc)",
              key: "sensors",
              href: "/product-category/engine-parts/electrical-systems/sensors-temperature-pressure-position-etc"
            },
            {
              name: "Starter Motors",
              key: "starter-motors",
              href: "/product-category/engine-parts/electrical-systems/starter-motors"
            },
            {
              name: "Wiring Harnesses",
              key: "wiring-harnesses",
              href: "/product-category/engine-parts/electrical-systems/wiring-harnesses"
            }
          ]
        },
        // Engine Block
        {
          name: "Engine Block",
          href: "/product-category/engine-parts/engine-block",
          key: "engine-parts-engine-block",
          items: [
            {
              name: "Crankshafts & Camshafts",
              key: "crankshafts-camshafts",
              href: "/product-category/engine-parts/engine-block/crankshafts-camshafts"
            },
            {
              name: "Cylinder Heads",
              key: "cylinder-heads",
              href: "/product-category/engine-parts/engine-block/cylinder-heads"
            },
            {
              name: "Flywheels & Flywheel Housings",
              key: "flywheels-flywheel-housings",
              href: "/product-category/engine-parts/engine-block/flywheels-flywheel-housings"
            },
            {
              name: "Pistons & Connecting Rods",
              key: "pistons-connecting-rods",
              href: "/product-category/engine-parts/engine-block/pistons-connecting-rods"
            },
            {
              name: "Valve Covers & Oil Sumps",
              key: "valve-covers-oil-sumps",
              href: "/product-category/engine-parts/engine-block/valve-covers-oil-sumps"
            },
            {
              name: "Valves & accessories",
              key: "valves-accessories",
              href: "/product-category/engine-parts/engine-block/valves-accessories"
            }
          ]
        },
        // Engine Lubrication System
        {
          name: "Engine Lubrication System",
          href: "/product-category/engine-parts/engine-lubrication-system",
          key: "engine-parts-lubrication",
          items: [
            {
              name: "Oil Lines & Accessories",
              key: "oil-lines-accessories",
              href: "/product-category/engine-parts/engine-lubrication-system/oil-lines-accessories"
            },
            {
              name: "Oil Pumps",
              key: "oil-pumps",
              href: "/product-category/engine-parts/engine-lubrication-system/oil-pumps"
            }
          ]
        },
        // Engine Mounts
        {
          name: "Engine Mounts",
          href: "/product-category/engine-parts/engine-mounts-engine-blocks-parts",
          key: "engine-parts-mounts"
        },
        // Exhaust Systems
        {
          name: "Exhaust Systems",
          href: "/product-category/engine-parts/exhaust-systems",
          key: "engine-parts-exhaust-systems",
          items: [
            {
              name: "Exhaust Elbows",
              key: "exhaust-elbows",
              href: "/product-category/engine-parts/exhaust-systems/exhaust-elbows"
            },
            {
              name: "Exhaust Manifolds",
              key: "exhaust-manifolds",
              href: "/product-category/engine-parts/exhaust-systems/exhaust-manifolds"
            }
          ]
        },
        // Fuel Systems
        {
          name: "Fuel Systems",
          href: "/product-category/engine-parts/fuel-systems",
          key: "engine-parts-fuel-systems",
          items: [
            {
              name: "Fuel Feed Pumps",
              key: "fuel-feed-pumps",
              href: "/product-category/engine-parts/fuel-systems/fuel-feed-pumps"
            },
            {
              name: "Fuel Filter Housings",
              key: "fuel-filter-housings",
              href: "/product-category/engine-parts/fuel-systems/fuel-filter-housings"
            },
            {
              name: "Fuel Lines",
              key: "fuel-lines",
              href: "/product-category/engine-parts/fuel-systems/fuel-lines"
            },
            {
              name: "Injection Pumps",
              key: "injection-pumps",
              href: "/product-category/engine-parts/fuel-systems/injection-pumps"
            },
            {
              name: "Injectors",
              key: "injectors",
              href: "/product-category/engine-parts/fuel-systems/injectors"
            }
          ]
        }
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
            { name: "Engine Gaskets", href: "/product-category/maintenance-repair-kits/engine-gaskets", key: "engine-gaskets" },
            { name: "Saildrive Repair Kits", href: "/product-category/maintenance-repair-kits/saildrive-repair-kits", key: "saildrive-repair-kits" },
            { name: "Water Pump Parts", href: "/product-category/maintenance-repair-kits/water-pump-parts", key: "water-pump-parts" },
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
      name: "Engines", href: "/product-category/engines", key: "engines",
    },
    { name: "Contact us", href: "/contact-us", key: "contact-us" },
    { name: "About us", href: "/about-us", key: "about-us" },
  ];

  return (
    <nav className="hidden lg:block bg-[#2b3a8f] h-[50px]">
      <div className="mx-auto max-w-7xl px-7 h-full flex items-center">
        <ul className="flex items-center gap-3 text-white text-sm font-medium z-50">
          {menus.map((menu) => (
            <NavNode key={menu.key ?? menu.name} item={menu} depth={0} />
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
          {item.items && (
            <span className="text-xs opacity-70">
              {depth === 0 ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </span>
          )}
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
              <NavNode key={subItem.key ?? subItem.name} item={subItem} depth={depth + 1} />
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}
