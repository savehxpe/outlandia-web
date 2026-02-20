import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import MagneticCTA from '../components/MagneticCTA';
import LeadForm from '../components/LeadForm';
import ScrollingLogos from '../components/ScrollingLogos';
import Footer from '../components/Footer';
import { getConvertedPrice } from '../hooks/useCurrency';

const ServiceCard = ({ title, description, icon, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.6 }}
        viewport={{ once: true }}
        whileHover={{ y: -10, boxShadow: '0 0 30px rgba(37,99,235,0.1)' }}
        className="p-8 rounded-[32px] bg-white/[0.03] border border-white/5 transition-all group hover:border-[#2563EB]/30"
    >
        <div className="w-14 h-14 rounded-2xl bg-[#2563EB]/20 flex items-center justify-center text-[#2563EB] mb-6 group-hover:scale-110 transition-transform">
            {icon}
        </div>
        <h3 className="text-2xl font-bold mb-4 text-[#F8FAFC]">{title}</h3>
        <p className="text-[#F8FAFC]/40 leading-relaxed">{description}</p>
    </motion.div>
);

const PricingTier = ({ tier, basePriceLSO, features, recommended = false, currentCurrency }) => (
    <motion.div
        whileHover={{ scale: 1.02, boxShadow: recommended ? '0 0 60px rgba(37,99,235,0.25)' : '0 0 30px rgba(37,99,235,0.1)' }}
        className={`p-10 rounded-[40px] border flex flex-col h-full transition-all ${recommended
                ? "bg-[#2563EB] border-[#2563EB]/70 shadow-[0_0_50px_rgba(37,99,235,0.2)]"
                : "bg-white/[0.03] border-white/5 hover:border-[#2563EB]/30"
            }`}
    >
        <span className="text-xs font-bold uppercase tracking-widest opacity-60 mb-2">{tier}</span>
        <div className="text-4xl font-black mb-8 italic">
            {getConvertedPrice(basePriceLSO, currentCurrency)}
            <span className="text-sm not-italic opacity-60">/once-off</span>
        </div>

        <div className="space-y-4 mb-10 flex-grow">
            {features.map((f, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-current" />
                    {f}
                </div>
            ))}
        </div>

        <button className={`w-full py-4 rounded-full font-bold transition-all cursor-pointer ${recommended ? "bg-[#F8FAFC] text-[#2563EB] hover:bg-gray-100" : "bg-white/10 hover:bg-white/20"
            }`}>
            Choose {tier}
        </button>
    </motion.div>
);

export default function ServicesPage({ currentCurrency, setCurrency }) {
    const navigate = useNavigate();

    const navLinks = [
        { label: 'Home', href: '#', onClick: (e) => { e.preventDefault(); navigate('/'); } },
        { label: 'Expertise', href: '#expertise' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'Contact', href: '#contact' },
    ];

    return (
        <div className="bg-transparent text-[#F8FAFC] min-h-screen overflow-x-hidden">
            {/* Navbar with Currency Flag Dropdown */}
            <Navbar
                currentCurrency={currentCurrency}
                setCurrency={setCurrency}
                navLinks={navLinks}
                onNavigate={(path) => navigate(path)}
            />

            <div className="pt-40 pb-20 px-8">
                {/* SECTION: WHAT WE DO */}
                <div id="expertise" className="max-w-7xl mx-auto mb-40">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-center max-w-3xl mx-auto mb-20"
                    >
                        <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter">OUR EXPERTISE.</h2>
                        <p className="text-xl text-[#F8FAFC]/40">Transforming local brands into global digital leaders through high-performance engineering.</p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <ServiceCard
                            delay={0.1}
                            title="Next-Gen Web"
                            description="Ultra-fast, interactive websites optimized for mobile data speeds in Lesotho. Built with Vercel for 99.9% uptime."
                            icon={<div className="w-6 h-6 border-2 border-current rounded" />}
                        />
                        <ServiceCard
                            delay={0.2}
                            title="Visual Identity"
                            description="Logos, brand guidelines, and social media assets that make your business look like a multinational."
                            icon={<div className="w-6 h-6 border-2 border-current rounded-full" />}
                        />
                        <ServiceCard
                            delay={0.3}
                            title="SEO & Growth"
                            description="Getting you to the first page of Google so local customers find you before your competitors."
                            icon={<div className="w-6 h-6 bg-current rounded-sm" />}
                        />
                    </div>
                </div>

                {/* SECTION: PRICING / PACKAGES */}
                <div id="pricing" className="max-w-6xl mx-auto mb-20 relative">
                    {/* Mist effect */}
                    <div className="absolute -bottom-20 left-0 w-full h-40 bg-gradient-to-t from-[#020202]/60 to-transparent pointer-events-none" />

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-center max-w-3xl mx-auto mb-20"
                    >
                        <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter">PACKAGES.</h2>
                        <p className="text-xl text-[#F8FAFC]/40">Transparent pricing. No hidden fees. Results guaranteed.</p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-6 items-center">
                        <PricingTier
                            tier="Standard"
                            basePriceLSO={4500}
                            currentCurrency={currentCurrency}
                            features={["3-Page Interactive Site", "Mobile Optimization", "Contact Form", "1 Month Support"]}
                        />
                        <PricingTier
                            recommended={true}
                            tier="Business"
                            basePriceLSO={8500}
                            currentCurrency={currentCurrency}
                            features={["Custom UI Design", "CMS (You can edit content)", "Advanced Animations", "SEO Setup", "Vercel Hosting"]}
                        />
                        <PricingTier
                            tier="Enterprise"
                            basePriceLSO={15000}
                            currentCurrency={currentCurrency}
                            features={["E-commerce / Booking", "Full Brand Identity", "Custom Integrations", "Priority 24/7 Support"]}
                        />
                    </div>
                </div>
            </div>

            {/* Scrolling Logos */}
            <ScrollingLogos />

            {/* Lead Form */}
            <LeadForm currentCurrency={currentCurrency} />

            {/* Premium Footer */}
            <Footer />
        </div>
    );
}
