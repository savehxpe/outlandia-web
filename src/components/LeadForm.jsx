import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getConvertedPrice } from '../hooks/useCurrency';

const LeadForm = ({ currentCurrency }) => {
    const [submitted, setSubmitted] = useState(false);
    const [selectedService, setSelectedService] = useState('Business');

    const prices = { Standard: 4500, Business: 8500, Enterprise: 15000 };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        // Integrate EmailJS or Formspree here
    };

    return (
        <section id="contact" className="py-40 px-8 max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative p-12 rounded-[48px] bg-white/5 border border-white/10 backdrop-blur-3xl overflow-hidden"
            >
                {/* Decorative background glow */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/20 blur-[100px] pointer-events-none" />

                <AnimatePresence mode="wait">
                    {!submitted ? (
                        <motion.div
                            key="form"
                            exit={{ opacity: 0, y: -20 }}
                            className="relative z-10"
                        >
                            <h2 className="text-4xl font-black mb-2 italic">START YOUR PROJECT.</h2>
                            <p className="text-gray-400 mb-10">Select a package to see your estimated investment in {currentCurrency}.</p>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-3 gap-4">
                                    {Object.keys(prices).map((pkg) => (
                                        <button
                                            key={pkg}
                                            type="button"
                                            onClick={() => setSelectedService(pkg)}
                                            className={`p-4 rounded-2xl border transition-all text-left cursor-pointer ${selectedService === pkg
                                                    ? "bg-blue-600 border-blue-400"
                                                    : "bg-white/5 border-white/10 hover:bg-white/10"
                                                }`}
                                        >
                                            <div className="text-[10px] uppercase font-bold opacity-60 mb-1">{pkg}</div>
                                            <div className="text-xl font-black">{getConvertedPrice(prices[pkg], currentCurrency)}</div>
                                        </button>
                                    ))}
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <input
                                        type="text" placeholder="Your Name" required
                                        className="bg-white/5 border border-white/10 p-4 rounded-2xl outline-none focus:border-blue-500 transition-colors text-white placeholder:text-gray-500"
                                    />
                                    <input
                                        type="email" placeholder="Email Address" required
                                        className="bg-white/5 border border-white/10 p-4 rounded-2xl outline-none focus:border-blue-500 transition-colors text-white placeholder:text-gray-500"
                                    />
                                </div>

                                <textarea
                                    placeholder="Tell us about your vision..." rows="4"
                                    className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl outline-none focus:border-blue-500 transition-colors text-white placeholder:text-gray-500 resize-none"
                                />

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    className="w-full py-5 bg-white text-black font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-white/5 cursor-pointer"
                                >
                                    Request Quote — {getConvertedPrice(prices[selectedService], currentCurrency)}
                                </motion.button>
                            </form>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center py-20"
                        >
                            <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-8">
                                <span className="text-4xl">✓</span>
                            </div>
                            <h3 className="text-3xl font-black mb-4 italic">WE GOT YOU.</h3>
                            <p className="text-gray-400">The Outlandia team will reach out within 24 hours.</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </section>
    );
};

export default LeadForm;
