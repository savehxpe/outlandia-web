import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import MagneticCTA from '../components/MagneticCTA';
import RuggedCard from '../components/RuggedCard';
import MissionStatement from '../components/MissionStatement';
import ScrollingLogos from '../components/ScrollingLogos';
import LeadForm from '../components/LeadForm';
import Footer from '../components/Footer';

export default function HomePage({ currentCurrency, setCurrency }) {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
    const navigate = useNavigate();

    const fadeInUp = {
        initial: { opacity: 0, y: 40 },
        whileInView: { opacity: 1, y: 0 },
        transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    };

    const navLinks = [
        { label: 'Discover', href: '#discover' },
        { label: 'Network', href: '#network' },
        { label: 'About', href: '#about' },
        { label: 'Services', href: '#', onClick: (e) => { e.preventDefault(); navigate('/services'); } },
    ];

    return (
        <div className="bg-transparent text-[#F8FAFC] min-h-screen selection:bg-[#2563EB]/50 overflow-x-hidden">
            {/* Scroll Progress Bar */}
            <motion.div className="fixed top-0 left-0 right-0 h-[2px] bg-[#2563EB] z-[100] origin-left" style={{ scaleX }} />

            {/* Navbar with Currency Flag Dropdown */}
            <Navbar
                currentCurrency={currentCurrency}
                setCurrency={setCurrency}
                navLinks={navLinks}
                onNavigate={(path) => navigate(path)}
            />

            {/* Hero Section */}
            <main className="relative pt-48 pb-20 px-8 max-w-7xl mx-auto">
                <motion.section {...fadeInUp} className="text-center">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="inline-block mb-6 px-4 py-1 rounded-full bg-[#2563EB]/10 border border-[#2563EB]/20 text-[#2563EB] text-[10px] font-bold tracking-[0.3em] uppercase"
                    >
                        Evolutionary Connectivity
                    </motion.div>

                    <h1 className="text-7xl md:text-9xl font-black mb-12 tracking-tight leading-[0.9]">
                        OUTLANDIA <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#F8FAFC] to-[#F8FAFC]/30 italic">
                            ENGINEERING THE SUMMIT.
                        </span>
                    </h1>

                    <div className="flex justify-center gap-6">
                        <MagneticCTA primary>Explore World</MagneticCTA>
                        <MagneticCTA onClick={() => navigate('/services')}>Contact Sales</MagneticCTA>
                    </div>
                </motion.section>

                {/* Mission Statement */}
                <MissionStatement />

                {/* Rugged Content Cards */}
                <section id="discover" className="relative grid md:grid-cols-3 gap-6 mb-40">
                    {/* Mist effect below cards */}
                    <div className="absolute -bottom-20 left-0 w-full h-40 bg-gradient-to-t from-[#020202]/80 to-transparent pointer-events-none" />
                    <RuggedCard
                        title="WEB ENGINEERING"
                        desc="High-performance sites that load lightning-fast, even on low-bandwidth connections."
                    />
                    <RuggedCard
                        title="VISUAL IDENTITY"
                        desc="Brand systems forged in the mountains — raw, bold, and impossible to ignore."
                    />
                    <RuggedCard
                        title="GROWTH SYSTEMS"
                        desc="SEO and analytics that put Lesotho businesses on the global map."
                    />
                </section>

                {/* Network Section */}
                <section id="network" className="mb-40 relative">
                    {/* Mist fade at bottom */}
                    <div className="absolute -bottom-20 left-0 w-full h-40 bg-gradient-to-t from-[#020202]/60 to-transparent pointer-events-none" />

                    <motion.div {...fadeInUp} className="text-center mb-20">
                        <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter text-[#F8FAFC]">THE NETWORK.</h2>
                        <p className="text-xl text-[#F8FAFC]/40 max-w-2xl mx-auto">Connecting visionary creators across Lesotho and beyond through cutting-edge digital infrastructure.</p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { number: '50+', label: 'Active Creators', desc: 'Building the future of digital media' },
                            { number: '99.9%', label: 'Uptime', desc: 'Enterprise-grade reliability' },
                            { number: '24/7', label: 'Support', desc: 'We never sleep so you can' },
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                {...fadeInUp}
                                transition={{ delay: i * 0.1, duration: 0.8 }}
                                whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(37,99,235,0.1)' }}
                                className="p-10 rounded-[32px] bg-white/[0.03] border border-white/5 text-center hover:border-[#2563EB]/30 transition-all"
                            >
                                <div className="text-5xl font-black text-[#2563EB] mb-2">{stat.number}</div>
                                <div className="text-xl font-bold mb-2 text-[#F8FAFC]">{stat.label}</div>
                                <div className="text-[#F8FAFC]/40">{stat.desc}</div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* About Section */}
                <section id="about" className="mb-20">
                    <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto">
                        <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter text-[#F8FAFC]">WHO WE ARE.</h2>
                        <p className="text-xl text-[#F8FAFC]/40 leading-relaxed mb-8">
                            Outlandia is a Lesotho-based digital agency building high-performance web experiences for local brands.
                            We transform businesses into digital leaders through next-gen web development, visual identity design, and SEO growth strategies.
                        </p>
                        <MagneticCTA primary onClick={() => navigate('/services')}>View Our Services</MagneticCTA>
                    </motion.div>
                </section>
            </main>

            {/* Scrolling Logos Marquee */}
            <ScrollingLogos />

            {/* Lead Form */}
            <LeadForm currentCurrency={currentCurrency} />

            {/* Premium Footer */}
            <Footer />
        </div>
    );
}
