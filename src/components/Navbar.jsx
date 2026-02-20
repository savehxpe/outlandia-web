import React from 'react';
import { motion } from 'framer-motion';
import OutlandiaLogo from './OutlandiaLogo';
import CurrencyFlagToggle from './CurrencyFlagToggle';

const Navbar = ({ currentCurrency, setCurrency, navLinks = [], onNavigate }) => (
    <nav className="fixed top-0 w-full z-50 px-8 py-4 flex justify-between items-center backdrop-blur-xl border-b border-white/5 bg-[#020202]/80">
        <div className="flex items-center gap-6">
            <div onClick={() => onNavigate && onNavigate('/')} className="cursor-pointer">
                <OutlandiaLogo />
            </div>

            {/* Currency Flag Dropdown */}
            <CurrencyFlagToggle currentCurrency={currentCurrency} setCurrency={setCurrency} />
        </div>

        <div className="flex gap-6 items-center text-xs font-bold uppercase tracking-widest text-[#F8FAFC]/60">
            {navLinks.map((link) => (
                <motion.a
                    key={link.label}
                    href={link.href || '#'}
                    onClick={link.onClick}
                    whileHover={{ y: -2, color: '#2563EB' }}
                    className="hidden md:block hover:text-[#2563EB] transition-colors"
                >
                    {link.label}
                </motion.a>
            ))}
            <button className="bg-[#F8FAFC] text-[#020202] px-5 py-2 rounded-full hover:scale-105 transition-transform cursor-pointer font-black text-xs tracking-widest">
                Hire Us
            </button>
        </div>
    </nav>
);

export default Navbar;
