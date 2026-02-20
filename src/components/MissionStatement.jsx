import React from 'react';
import { motion } from 'framer-motion';

const MissionStatement = () => (
    <section className="py-60 px-8 relative">
        {/* Mist fade */}
        <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#020202]/50 to-transparent pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="inline-block mb-12"
            >
                <div className="h-[1px] w-24 bg-[#2563EB] mx-auto mb-8" />
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter italic text-[#F8FAFC]">
                    FROM THE PEAKS OF LESOTHO <br />
                    <span className="text-[#2563EB]">TO THE GLOBAL FRONTIER.</span>
                </h2>
            </motion.div>

            <p className="text-xl md:text-2xl text-[#F8FAFC]/40 leading-relaxed max-w-3xl mx-auto font-light">
                Outlandia isn't just a studio; it's a digital forge. We take the rugged resilience of our
                home—the Kingdom in the Sky—and transform it into high-performance web experiences.
                We build fast, we build smart, and we build to last.
            </p>

            <div className="mt-20 flex justify-center gap-4">
                <span className="text-[10px] tracking-[0.4em] text-[#F8FAFC]/20">29.3151° S, 27.4869° E</span>
            </div>
        </div>
    </section>
);

export default MissionStatement;
