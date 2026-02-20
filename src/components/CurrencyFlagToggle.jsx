import React from 'react';
import { motion } from 'framer-motion';

const CurrencyFlagToggle = ({ currentCurrency, setCurrency }) => {
    const options = {
        LSO: { label: 'M', flag: '🇱🇸', name: 'Lesotho' },
        ZAR: { label: 'R', flag: '🇿🇦', name: 'RSA' },
        USD: { label: '$', flag: '🇺🇸', name: 'Global' },
        GBP: { label: '£', flag: '🇬🇧', name: 'UK' }
    };

    return (
        <div className="relative group">
            <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full cursor-pointer hover:border-blue-500/50 transition-all backdrop-blur-md"
            >
                <span className="text-lg leading-none">{options[currentCurrency].flag}</span>
                <span className="text-xs font-black tracking-widest">{options[currentCurrency].label}</span>
            </motion.div>

            {/* Dropdown Menu */}
            <div className="absolute top-full right-0 mt-3 p-2 w-40 bg-[#0a0a0a]/90 border border-white/10 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all backdrop-blur-2xl shadow-2xl">
                {Object.entries(options).map(([code, info]) => (
                    <button
                        key={code}
                        onClick={() => setCurrency(code)}
                        className={`w-full px-4 py-3 flex items-center justify-between hover:bg-blue-600/20 rounded-xl transition-colors text-left cursor-pointer ${currentCurrency === code ? 'bg-blue-600/10' : ''
                            }`}
                    >
                        <span className="flex items-center gap-3">
                            <span>{info.flag}</span>
                            <span className="text-[10px] font-bold text-gray-300">{info.name}</span>
                        </span>
                        <span className="text-[10px] font-black text-blue-500">{info.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default CurrencyFlagToggle;
