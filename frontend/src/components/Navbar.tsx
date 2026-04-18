"use client";

import React from 'react';
import { BookOpen, Search, MessageSquare, LayoutDashboard } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
    return (
        <motion.nav 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 glass m-4 rounded-2xl"
        >
            <div className="flex items-center gap-2">
                <div className="p-2 bg-blue-600 rounded-lg">
                    <BookOpen className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-bold tracking-tight">BookIntel</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
                <NavLink icon={<LayoutDashboard size={18} />} label="Dashboard" active />
                <NavLink icon={<MessageSquare size={18} />} label="AI Assistant" />
            </div>

            <div className="flex items-center gap-4">
                <button className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-full transition-colors">
                    <Search size={20} />
                </button>
                <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500" />
            </div>
        </motion.nav>
    );
};

const NavLink = ({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) => (
    <a href="#" className={`flex items-center gap-2 font-medium transition-all ${active ? 'text-blue-600' : 'text-zinc-500 hover:text-black dark:hover:text-white'}`}>
        {icon}
        {label}
    </a>
);

export default Navbar;
