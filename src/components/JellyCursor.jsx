import React, { useEffect } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const JellyCursor = () => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 20, stiffness: 150, mass: 0.5 };
    const cursorX = useSpring(mouseX, springConfig);
    const cursorY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const handleMouseMove = (e) => {
            mouseX.set(e.clientX - 16);
            mouseY.set(e.clientY - 16);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <motion.div
            style={{ x: cursorX, y: cursorY }}
            className="fixed top-0 left-0 w-8 h-8 bg-blue-500/40 rounded-full border border-blue-400/50 pointer-events-none z-[9999] backdrop-blur-[2px]"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
        />
    );
};

export default JellyCursor;
