import React from 'react';

const Footer = () => (
    <footer className="pt-40 pb-10 px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
            <div>
                <div className="text-2xl font-black mb-6 italic tracking-tighter text-[#F8FAFC]">
                    OUTLAND<span className="text-[#2563EB]">IA</span>
                </div>
                <p className="text-gray-500 max-w-xs text-sm">
                    Engineering the digital frontier from Lesotho to the world. High-performance apps, global reach.
                </p>
            </div>

            <div className="grid grid-cols-2 gap-20">
                <div className="flex flex-col gap-4 text-xs font-bold uppercase tracking-widest">
                    <span className="text-gray-600">Navigation</span>
                    <a href="#" className="hover:text-[#2563EB] transition-colors text-gray-400">Home</a>
                    <a href="#services" className="hover:text-[#2563EB] transition-colors text-gray-400">Services</a>
                    <a href="#contact" className="hover:text-[#2563EB] transition-colors text-gray-400">Contact</a>
                </div>
                <div className="flex flex-col gap-4 text-xs font-bold uppercase tracking-widest">
                    <span className="text-gray-600">Connect</span>
                    <a href="#" className="hover:text-[#2563EB] transition-colors text-gray-400">Instagram</a>
                    <a href="#" className="hover:text-[#2563EB] transition-colors text-gray-400">GitHub</a>
                    <a href="#" className="hover:text-[#2563EB] transition-colors text-gray-400">LinkedIn</a>
                </div>
            </div>
        </div>

        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/5 flex justify-between items-center text-[10px] text-gray-600 uppercase tracking-[0.2em]">
            <span>© 2026 OUTLANDIA SYSTEMS</span>
            <span>Built in Maseru</span>
        </div>
    </footer>
);

export default Footer;
