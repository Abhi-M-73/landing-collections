
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiZap, FiTarget, FiRepeat, FiPackage, FiMessageCircle, FiPhoneCall, FiChevronDown, FiLayers, FiShield, FiCpu } from 'react-icons/fi';
import { FaBrain } from 'react-icons/fa';

// --- Advanced Theme ---
const theme = {
    colors: {
        bg: '#080908',
        primary: '#DDF496',
        secondary: '#1A1D1B',
        accent: '#22C55E',
        textMain: '#F8FAFC',
        textMuted: '#94A3B8',
        glass: 'rgba(15, 18, 16, 0.7)',
    },
};

const LandingPage5 = () => {
    // --- Animations ---
    const fadeInUp = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
    };

    // --- Sub-Components ---
    const NavLink = ({ children }) => (
        <a href="#" className="relative group text-sm font-medium text-slate-400 hover:text-white transition-colors">
            {children}
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-lime-300 transition-all group-hover:w-full" />
        </a>
    );

    const FeatureCard = ({ icon: Icon, title, desc, colSpan = "col-span-1" }) => (
        <motion.div
            whileHover={{ y: -10 }}
            className={`relative p-8 rounded-[2rem] border border-white/5 bg-gradient-to-b from-white/[0.03] to-transparent overflow-hidden group ${colSpan}`}
        >
            <div className="absolute inset-0 bg-lime-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-lime-500/10 flex items-center justify-center text-lime-300 mb-6 border border-lime-500/20">
                    <Icon size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">{title}</h3>
                <p className="text-slate-400 leading-relaxed mb-6">{desc}</p>
                <div className="flex items-center gap-2 text-lime-300 font-semibold text-sm cursor-pointer group/link">
                    Learn More <FiArrowRight className="group-hover/link:translate-x-1 transition-transform" />
                </div>
            </div>
        </motion.div>
    );

    return (
        <div className="min-h-screen selection:bg-lime-500/30 text-slate-200 overflow-x-hidden" style={{ backgroundColor: theme.colors.bg }}>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
                body { font-family: 'Plus Jakarta Sans', sans-serif; }
                .mesh-gradient {
                    background-image: radial-gradient(at 0% 0%, hsla(73, 82%, 77%, 0.08) 0, transparent 50%), 
                                      radial-gradient(at 100% 100%, hsla(142, 70%, 50%, 0.05) 0, transparent 50%);
                }
            `}</style>

            {/* Navbar */}
            <nav className="fixed top-0 w-full z-[100] px-6 py-4">
                <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3 rounded-2xl border border-white/5 bg-black/20 backdrop-blur-xl">
                    <div className="flex items-center gap-10">
                        <div className="flex items-center gap-2 font-black text-xl tracking-tighter text-white">
                            <div className="w-8 h-8 bg-lime-300 rounded-lg flex items-center justify-center text-black">
                                <FiZap />
                            </div>
                            VEON.AI
                        </div>
                        <div className="hidden md:flex items-center gap-8">
                            <NavLink>Features</NavLink>
                            <NavLink>Solutions</NavLink>
                            <NavLink>Pricing</NavLink>
                            <NavLink>Company</NavLink>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="text-sm font-semibold text-white/70 hover:text-white transition-colors">Login</button>
                        <button className="bg-white text-black px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-lime-300 transition-all active:scale-95 shadow-lg shadow-white/5">
                            Get Started
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-6 mesh-gradient min-h-screen flex flex-col items-center justify-center overflow-hidden">
                {/* Background Glows */}
                <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-lime-500/10 blur-[120px] rounded-full" />

                <motion.div
                    initial="hidden" animate="visible" variants={fadeInUp}
                    className="relative z-10 text-center max-w-5xl"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-[10px] uppercase font-bold tracking-[0.2em] text-lime-300 mb-8 backdrop-blur-md">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-lime-500"></span>
                        </span>
                        New: v2.0 Engine is live
                    </div>

                    <h1 className="text-6xl md:text-8xl font-extrabold text-white mb-8 tracking-tight leading-[0.95]">
                        Intelligence that <br />
                        <span className="bg-gradient-to-r from-lime-200 to-lime-500 bg-clip-text text-transparent">thinks with you.</span>
                    </h1>

                    <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
                        Veon is the world's first contextual AI operating system. It doesn't just process data—it understands your intent.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <button className="group relative px-8 py-4 bg-lime-300 text-black font-bold rounded-2xl overflow-hidden transition-all hover:pr-12">
                            <span className="relative z-10">Deploy Free Instance</span>
                            <FiArrowRight className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all" />
                        </button>
                        <button className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all backdrop-blur-md">
                            Watch Demo
                        </button>
                    </div>
                </motion.div>

                {/* Dashboard Preview Mockup */}
                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="mt-20 relative w-full max-w-6xl mx-auto"
                >
                    <div className="relative rounded-[2.5rem] border border-white/10 bg-black/40 p-2 backdrop-blur-3xl">
                        <div className="rounded-[2rem] overflow-hidden border border-white/5 shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2832&auto=format&fit=crop"
                                alt="Dashboard"
                                className="w-full h-auto opacity-80"
                            />
                        </div>
                        {/* Floating Interaction UI */}
                        <div className="absolute -left-10 top-1/4 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl shadow-2xl hidden lg:block">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-lime-400 rounded-full flex items-center justify-center text-black font-bold">84%</div>
                                <div>
                                    <div className="text-[10px] text-slate-400 font-bold uppercase">Efficiency</div>
                                    <div className="text-sm font-bold text-white">+12.4% This Week</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Bento Grid Features */}
            <section className="py-32 px-6 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Engineered for the <br />high-performance teams.</h2>
                        <p className="text-slate-400 text-lg">We've rebuilt AI from the ground up to focus on privacy, speed, and actual utility.</p>
                    </div>
                    <button className="text-lime-300 font-bold flex items-center gap-2 hover:gap-4 transition-all">
                        View all capabilities <FiArrowRight />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FeatureCard
                        icon={FaBrain}
                        title="Neural Memory"
                        desc="Veon learns your business logic and tone of voice, ensuring every output feels natively yours."
                        colSpan="md:col-span-2"
                    />
                    <FeatureCard
                        icon={FiShield}
                        title="Zero-Trust Privacy"
                        desc="Your data is never used to train public models. Period."
                    />
                    <FeatureCard
                        icon={FiCpu}
                        title="Auto-Compute"
                        desc="Scales resources based on task complexity automatically."
                    />
                    <FeatureCard
                        icon={FiLayers}
                        title="Multi-Stack Sync"
                        desc="Integrate with over 400+ enterprise tools in a single click."
                        colSpan="md:col-span-2"
                    />
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-6">
                <div className="max-w-7xl mx-auto rounded-[3rem] bg-lime-300 p-12 md:p-24 text-center overflow-hidden relative group">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-black/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:bg-black/10 transition-colors" />
                    <h2 className="text-4xl md:text-6xl font-black text-black mb-8 tracking-tighter">Ready to experience <br />the future of work?</h2>
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                        <button className="bg-black text-white px-10 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition-transform">
                            Start Building for Free
                        </button>
                        <button className="border-2 border-black/10 text-black px-10 py-5 rounded-2xl font-bold text-lg hover:bg-black/5 transition-colors">
                            Contact Sales
                        </button>
                    </div>
                </div>
            </section>

            {/* Simple Footer */}
            <footer className="py-12 px-6 border-t border-white/5">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="text-white/40 text-sm">© 2026 VEON AI. Crafted for the future.</div>
                    <div className="flex gap-8 text-sm font-medium text-slate-500">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Security</a>
                        <a href="#" className="hover:text-white transition-colors">Changelog</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage5;