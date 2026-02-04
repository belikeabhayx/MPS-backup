"use client";

import React, { useState } from "react";
import { User, LogOut, ChevronDown, X } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface MobileSidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

const MobileSidebar = ({ isOpen, onClose }: MobileSidebarProps) => {
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);

    const toggleDropdown = (name: string) => {
        setOpenDropdown(openDropdown === name ? null : name);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 z-40"
                        onClick={onClose}
                    />

                    {/* Sidebar */}
                    <motion.div
                        initial={{ x: "-100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "-100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed top-0 left-0 w-[85%] max-w-[320px] h-full bg-[#263586] z-50 overflow-y-auto text-white flex flex-col justify-between pb-8 shadow-xl"
                    >
                        <div className="p-6">
                            {/* My Account Button */}
                            <button className="w-full bg-white text-[#263586] text-[20px] flex items-center gap-3 px-4 py-3 rounded-md font-medium mb-8 text-base mt-16">
                                <User className="w-5 h-5" />
                                My account
                            </button>

                            {/* Navigation Links */}
                            <nav className="flex flex-col gap-5 text-[20px]">
                                <Link
                                    href="/"
                                    className="text-[17px] font-normal hover:text-gray-200"
                                >
                                    Home
                                </Link>
                                <Link
                                    href="/products"
                                    className="text-[17px] font-normal hover:text-gray-200"
                                >
                                    All products
                                </Link>

                                {/* Dropdowns */}
                                {[
                                    { label: "Around the engine", id: "around-engine" },
                                    { label: "Engine Parts", id: "engine-parts" },
                                    { label: "Engine Service Parts", id: "service-parts" },
                                    { label: "Engines", id: "engines" },
                                ].map((item) => (
                                    <div key={item.id}>
                                        <button
                                            onClick={() => toggleDropdown(item.id)}
                                            className="w-full flex items-center justify-between text-[17px] font-normal hover:text-gray-200"
                                        >
                                            {item.label}
                                            <ChevronDown
                                                className={`w-5 h-5 transition-transform duration-200 ${openDropdown === item.id ? "rotate-180" : ""
                                                    }`}
                                            />
                                        </button>
                                        <AnimatePresence>
                                            {openDropdown === item.id && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    className="overflow-hidden"
                                                >
                                                    <div className="pl-4 mt-3 flex flex-col gap-3 text-[15px] text-gray-300">
                                                        <Link href="#">Sample Link 1</Link>
                                                        <Link href="#">Sample Link 2</Link>
                                                        <Link href="#">Sample Link 3</Link>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}

                                <Link
                                    href="/contact-us"
                                    className="text-[17px] font-normal hover:text-gray-200"
                                >
                                    Contact us
                                </Link>
                                <Link
                                    href="/about-us"
                                    className="text-[17px] font-normal hover:text-gray-200"
                                >
                                    About us
                                </Link>
                            </nav>
                        </div>

                        {/* Logout Button */}
                        <div className="px-6 mt-4">
                            <button className="w-full bg-[#fa3f49] text-white flex items-center gap-3 px-4 py-3 rounded-md font-medium hover:bg-red-600 transition-colors">
                                <LogOut className="w-5 h-5" />
                                Logout
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default MobileSidebar;
