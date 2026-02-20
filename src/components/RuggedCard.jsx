import React from 'react';
import { motion } from 'framer-motion';

const RuggedCard = ({ title, desc }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        whileHover={{ y: -5, boxShadow: '0 0 30px rgba(37,99,235,0.1)' }}
        className="p-8 bg-gradient-to-br from-white/[0.03] to-transparent border border-white/5 rounded-2xl backdrop-blur-sm hover:border-[#2563EB]/30 transition-all"
    >
        <h3 className="text-xs font-bold text-[#2563EB] uppercase tracking-widest mb-4">// {title}</h3>
        <p className="text-xl font-bold text-[#F8FAFC] mb-4 italic">{desc}</p>
        <div className="h-[1px] w-12 bg-[#2563EB]/50" />
    </motion.div>
);

export default RuggedCard;
