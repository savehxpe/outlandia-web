import React from 'react';
import { motion } from 'framer-motion';

const OutlandiaLogo = ({ className = "" }) => (
    <div className={`flex items-center gap-3 ${className}`}>
        <div className="relative">
            {/* Icon: mountain peak + signal bars */}
            <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-end justify-center pb-1 overflow-hidden">
                <div className="w-1 bg-blue-500 h-3 mx-[1px]" />
                <div className="w-1 bg-blue-500 h-5 mx-[1px]" />
                <div className="w-1 bg-blue-500 h-4 mx-[1px]" />
            </div>
        </div>
        <span className="font-black text-xl tracking-[0.2em] text-white">
            OUTLAND<span className="text-blue-500">IA</span>
        </span>
    </div>
);

export default OutlandiaLogo;
