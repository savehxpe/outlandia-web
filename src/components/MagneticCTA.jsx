import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

const MagneticCTA = ({ children, primary = false, onClick }) => {
    const ref = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouse = (e) => {
        const { clientX, clientY } = e;
        const { left, top, width, height } = ref.current.getBoundingClientRect();
        const x = clientX - (left + width / 2);
        const y = clientY - (top + height / 2);
        setPosition({ x: x * 0.35, y: y * 0.35 });
    };

    const reset = () => setPosition({ x: 0, y: 0 });

    return (
        <motion.button
            ref={ref}
            onMouseMove={handleMouse}
            onMouseLeave={reset}
            animate={{ x: position.x, y: position.y }}
            transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
            onClick={onClick}
            className={`
        relative px-10 py-4 rounded-full font-bold transition-all cursor-pointer
        ${primary
                    ? "bg-blue-600 text-white shadow-[0_0_30px_rgba(37,99,235,0.3)] hover:shadow-blue-500/60"
                    : "bg-white/5 border border-white/10 text-white hover:bg-white/10"}
      `}
        >
            {children}
        </motion.button>
    );
};

export default MagneticCTA;
