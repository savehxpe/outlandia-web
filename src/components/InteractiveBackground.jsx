import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';

const TechDorseyBackground = () => {
    const mouseX = useMotionValue(50);
    const mouseY = useMotionValue(50);

    const smoothX = useSpring(mouseX, { damping: 50, stiffness: 200 });
    const smoothY = useSpring(mouseY, { damping: 50, stiffness: 200 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            mouseX.set((e.clientX / window.innerWidth) * 100);
            mouseY.set((e.clientY / window.innerHeight) * 100);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const background = useMotionTemplate`radial-gradient(600px circle at ${smoothX}% ${smoothY}%, rgba(37, 99, 235, 0.12) 0%, transparent 50%)`;

    return (
        <div className="fixed inset-0 -z-10 bg-[#020202] overflow-hidden">
            {/* Carbon Fiber / Topo Lines */}
            <div className="absolute inset-0 opacity-[0.04] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay" />

            {/* Fluid Cursor Atmosphere */}
            <motion.div
                className="absolute inset-0 opacity-40"
                style={{ background }}
            />

            {/* Mountain Peak Gradient */}
            <div className="absolute bottom-0 left-0 w-full h-[50vh] bg-gradient-to-t from-[#2563EB]/5 to-transparent" />

            {/* Mist Effect — top fade */}
            <div className="absolute top-0 left-0 w-full h-[20vh] bg-gradient-to-b from-[#020202] to-transparent" />
        </div>
    );
};

export default TechDorseyBackground;
