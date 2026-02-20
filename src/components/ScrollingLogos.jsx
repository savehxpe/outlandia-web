import React from 'react';
import { motion } from 'framer-motion';

const ScrollingLogos = () => {
    const logos = ["Vercel", "React", "Tailwind", "Framer", "Node.js", "Outlandia"];

    return (
        <div className="py-20 border-y border-white/5 bg-white/[0.01] overflow-hidden">
            <div className="flex whitespace-nowrap">
                <motion.div
                    animate={{ x: [0, -1000] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="flex gap-20 items-center px-10"
                >
                    {[...logos, ...logos].map((logo, i) => (
                        <span key={i} className="text-4xl md:text-6xl font-black opacity-10 hover:opacity-50 transition-opacity cursor-default uppercase tracking-tighter">
                            {logo}
                        </span>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default ScrollingLogos;
