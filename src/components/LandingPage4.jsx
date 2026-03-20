import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiZap, FiTarget,  FiRepeat, FiPackage, FiMessageCircle, FiPhoneCall, FiChevronDown } from 'react-icons/fi';
import { FaBrain } from 'react-icons/fa';

// --- Global Theme Styles ---
const theme = {
    colors: {
        bg: '#101311', // Deep charcoal/black
        primary: '#DDF496', // Bright lime/chartreuse for highlights
        cardBg: 'rgba(25, 29, 26, 0.4)', // Slightly transparent card background
        textMain: '#FFFFFF', // Pure white
        textMuted: '#A0AFA6', // Grey-green for descriptions
        spotlight: 'radial-gradient(ellipse at top, #DDF49633, transparent 80%)', // Subtle top luminous glow
    },
    borders: 'rgba(255, 255, 255, 0.08)', // Thin white-on-dark lines
    grid: 'repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.03), rgba(255, 255, 255, 0.03) 1px, transparent 1px, transparent 64px), repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.03), rgba(255, 255, 255, 0.03) 1px, transparent 1px, transparent 64px)',
};

const LandingPage4 = () => {
    const fadeInSlideUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            },
        },
    };

    // --- Sub-Components ---

    const GlassCard = ({ children, className }) => (
        <div
            className={`p-1 border backdrop-blur-3xl rounded-3xl overflow-hidden group ${className}`}
            style={{
                backgroundColor: theme.colors.cardBg,
                borderColor: theme.borders,
            }}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent group-hover:from-lime-500/10 transition-all duration-500" />
            <div className="relative p-10 h-full flex flex-col">{children}</div>
        </div>
    );

    const SpotlightButton = ({ children, variant }) => {
        const isPrimary = variant === 'primary';
        return (
            <motion.button
                whileHover={{ scale: 1.05, boxShadow: isPrimary ? '0 0 40px rgba(221, 244, 150, 0.3)' : '0 0 40px rgba(255, 255, 255, 0.1)' }}
                whileTap={{ scale: 0.98 }}
                className={`inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 ${isPrimary ? 'bg-lime-200 text-black' : 'border border-white/20 text-white hover:bg-white/5'
                    }`}
                style={{
                    backgroundColor: isPrimary ? theme.colors.primary : undefined,
                    color: isPrimary ? '#101311' : theme.colors.textMain,
                }}
            >
                {children}
            </motion.button>
        );
    };

    // --- Sections ---

    const Navbar = () => (
        <nav
            className="fixed top-0 w-full z-50 flex items-center justify-between px-10 py-5 border-b backdrop-blur-md"
            style={{
                backgroundColor: `${theme.colors.bg}80`,
                borderColor: theme.borders,
            }}
        >
            <div className="flex items-center gap-12">
                <a href="#" className="flex items-center gap-3 font-bold text-2xl tracking-tighter" style={{ color: theme.colors.textMain }}>
                    <FiZap style={{ color: theme.colors.primary }} /> VEON AI
                </a>
                <div className="hidden md:flex items-center gap-9 text-sm font-medium">
                    {['Product', 'Enterprise', 'Solutions', 'Pricing'].map((item) => (
                        <a key={item} href="#" className="transition-colors hover:text-lime-300" style={{ color: theme.colors.textMuted }}>
                            {item} <FiChevronDown className="inline -mt-0.5 opacity-50" />
                        </a>
                    ))}
                </div>
            </div>
            <div className="flex items-center gap-6">
                <a href="#" className="text-sm font-medium hover:text-white" style={{ color: theme.colors.textMuted }}>
                    Sign in
                </a>
                <SpotlightButton variant="primary">Start Free Trial</SpotlightButton>
            </div>
        </nav>
    );

    const Hero = () => (
        <section className="relative pt-40 md:pt-60 pb-32 px-10 min-h-screen flex flex-col items-center justify-center text-center overflow-hidden">
            {/* Background & Grids */}
            <div className="absolute top-0 left-0 w-full h-[60%] pointer-events-none" style={{ background: theme.colors.spotlight }} />
            <div className="absolute inset-0 z-0 opacity-40" style={{ background: theme.grid }} />

            {/* Content */}
            <motion.div variants={fadeInSlideUp} initial="hidden" animate="visible" className="relative z-10 max-w-4xl">
                <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-10">
                    <FiZap style={{ color: theme.colors.primary }} />
                    <span className="text-xs uppercase font-semibold tracking-widest text-lime-200">The Next Gen AI Copilot</span>
                </div>

                <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[1.05] tracking-tight" style={{ color: theme.colors.textMain }}>
                    Work Smarter <br />
                    <span style={{ color: theme.colors.primary }}>with Better Outcomes.</span>
                </h1>
                <p className="text-2xl max-w-2xl mx-auto mb-16 leading-relaxed" style={{ color: theme.colors.textMuted }}>
                    Veon AI is the intelligent core that adapts to your unique workflow, learning, and evolving with your dynamic business needs.
                </p>

                <div className="flex justify-center gap-5">
                    <SpotlightButton variant="primary">Try Free Trial</SpotlightButton>
                    <SpotlightButton variant="secondary">Book a Demo <FiArrowRight className="inline" /></SpotlightButton>
                </div>
            </motion.div>

            {/* Background Large Curves */}
            <div className="absolute bottom-[-10vw] left-[-10vw] w-[120vw] h-[60vw] rounded-t-full pointer-events-none" style={{ backgroundColor: '#141816', border: `1px solid ${theme.borders}` }} />
            <div className="absolute bottom-[-20vw] left-[-20vw] w-[140vw] h-[70vw] rounded-t-full pointer-events-none" style={{ backgroundColor: theme.colors.bg }} />
        </section>
    );

    const IntegrationsLogos = () => (
        <section className="py-24 border-y" style={{ borderColor: theme.borders }}>
            <div className="max-w-7xl mx-auto px-10">
                <p className="text-center text-xs font-bold uppercase tracking-[0.3em] mb-12" style={{ color: theme.colors.textMuted }}>
                    Seamless Integration with Your Tech Stack
                </p>
                <div className="grid grid-cols-2 md:grid-cols-6 gap-10 items-center text-center">
                    {['Salesforce', 'Jira', 'Notion', 'Slack', 'Zendesk', 'Linear'].map((logo, i) => (
                        <motion.div key={logo} whileHover={{ y: -5 }} className="text-gray-600 font-bold text-lg select-none">
                            {logo.toUpperCase()}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );

    const FeaturesGrid = () => (
        <section className="py-32 px-10 max-w-7xl mx-auto">
            <div className="text-center mb-24 max-w-3xl mx-auto">
                <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-6">
                    <FaBrain style={{ color: theme.colors.primary }} />
                    <span className="text-xs uppercase font-semibold tracking-widest text-lime-200">The Power of Veon</span>
                </div>
                <h2 className="text-5xl font-extrabold mb-8 tracking-tighter" style={{ color: theme.colors.textMain }}>
                    Automate the Mundane, Amplify the Human.
                </h2>
                <p className="text-lg leading-relaxed" style={{ color: theme.colors.textMuted }}>
                    Experience an intelligent partner that understands context, predicts needs, and eliminates execution bottlenecks across your entire organization.
                </p>
            </div>

            <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                    { icon: <FaBrain rain />, title: "Contextual Intelligence", desc: "Never repeat yourself. Veon remembers history and context across all integrated platforms." },
                    { icon: <FiPackage />, title: "Predictive Operations", desc: "AI forecasts demand, potential supply chain issues, and optimizes resource allocation." },
                    { icon: <FiRepeat />, title: "Hyper-Adaptive Flows", desc: "Our models don't just stay static. They learn from your successful projects and suggest refined workflows." },
                    { icon: <FiTarget />, title: "Precision Analytics", desc: "Get real-time insights with AI-driven correlation and causal analysis, not just descriptive dashboards." },
                ].map((f, i) => (
                    <GlassCard key={i} className="hover:border-lime-500/30 transition-colors">
                        <div className="w-14 h-14 rounded-2xl border border-white/10 flex items-center justify-center text-2xl mb-8 group-hover:scale-110 transition-transform duration-500" style={{ backgroundColor: theme.colors.bg, color: theme.colors.primary }}>
                            {f.icon}
                        </div>
                        <h3 className="text-3xl font-bold mb-4 tracking-tighter" style={{ color: theme.colors.textMain }}>{f.title}</h3>
                        <p className="leading-relaxed flex-grow mb-8" style={{ color: theme.colors.textMuted }}>{f.desc}</p>
                        <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide uppercase hover:text-white transition-colors" style={{ color: theme.colors.textMain }}>
                            Explore <FiArrowRight className="inline group-hover:translate-x-1.5 transition-transform" />
                        </a>
                    </GlassCard>
                ))}
            </motion.div>
        </section>
    );

    const UseCaseSlider = () => (
        <section className="py-32 px-10 bg-[#0c0f0d] border-t overflow-hidden" style={{ borderColor: theme.borders }}>
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20 items-center">
                <div className="md:w-1/2">
                    <h2 className="text-5xl font-extrabold mb-8 tracking-tighter" style={{ color: theme.colors.textMain }}>
                        Transforming Complex Workflows into Simple Actions.
                    </h2>
                    <p className="text-lg leading-relaxed mb-12" style={{ color: theme.colors.textMuted }}>
                        From sales forecasting to complex product engineering cycles, see how Veon optimizes outcomes for different teams.
                    </p>
                    <div className="flex gap-4">
                        {['Sales', 'Support', 'Dev', 'Ops'].map((tab, i) => (
                            <button key={tab} className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${i === 1 ? 'text-black bg-lime-200' : 'text-gray-500 bg-white/5 border border-white/10'}`}>
                                For {tab}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="md:w-1/2 relative">
                    <div className="absolute -inset-10 bg-lime-500/10 blur-[100px] rounded-full pointer-events-none" />
                    <div className="relative border border-lime-500/20 rounded-[2.5rem] bg-lime-950/20 p-5 group aspect-video">
                        <img src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2000&auto=format&fit=crop" alt="AI Interface Mockup" className="w-full h-full object-cover rounded-[1.8rem] border border-white/10 opacity-70 grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:opacity-100" />
                        <div className="absolute inset-5 bg-black/60 backdrop-blur-sm rounded-[1.8rem] flex flex-col items-center justify-center text-center p-10 group-hover:opacity-0 transition-opacity duration-500">
                            <FiMessageCircle className="text-6xl text-lime-400 mb-6" />
                            <p className="text-xl text-white font-medium max-w-sm">"Veon AI handled 80% of routine support tickets, letting our humans focus on high-impact solutions."</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );

    const CTAFooter = () => (
        <footer className="relative pt-40 pb-20 px-10 overflow-hidden" style={{ backgroundColor: theme.colors.bg, borderTop: `1px solid ${theme.borders}` }}>
            <div className="absolute inset-x-0 bottom-0 z-0 h-full opacity-40 pointer-events-none" style={{ background: theme.grid }} />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[40%] bg-lime-500/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 relative z-10 text-left">
                <div className="md:col-span-4">
                    <div className="flex items-center gap-3 font-bold text-2xl tracking-tighter mb-6" style={{ color: theme.colors.textMain }}>
                        <FiZap style={{ color: theme.colors.primary }} /> VEON AI
                    </div>
                    <p className="text-sm leading-relaxed mb-10 max-w-xs" style={{ color: theme.colors.textMuted }}>
                        Evolving intelligence for the next generation of productive work. Built with love in Seattle.
                    </p>
                    <SpotlightButton variant="secondary"><FiPhoneCall className="inline -mt-0.5 mr-2" /> Talk to Sales</SpotlightButton>
                </div>

                <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-12">
                    {[
                        { title: 'Platform', links: ['Copilot', 'API', 'Automations', 'Security'] },
                        { title: 'Company', links: ['About', 'Careers', 'Contact', 'Blog'] },
                        { title: 'Resources', links: ['Docs', 'Status', 'FAQ', 'Trust'] },
                        { title: 'Compare', links: ['vs. Monday', 'vs. Asana', 'vs. Linear', 'vs. Jira'] },
                    ].map((col) => (
                        <div key={col.title}>
                            <h5 className="text-white font-bold text-sm mb-6 tracking-wide uppercase">{col.title}</h5>
                            <ul className="space-y-4">
                                {col.links.map((link) => (
                                    <li key={link}><a href="#" className="text-sm transition-colors hover:text-white" style={{ color: theme.colors.textMuted }}>{link}</a></li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-20 pt-10 border-t flex flex-col md:flex-row justify-between items-center gap-6" style={{ borderColor: theme.borders }}>
                <p className="text-xs text-gray-600">© 2026 Veon Labs Inc. All rights reserved. Your data is your own.</p>
                <div className="flex gap-8 text-xs text-gray-600">
                    <a href="#" className="hover:text-white">Privacy</a>
                    <a href="#" className="hover:text-white">Terms</a>
                    <a href="#" className="hover:text-white">Cookies</a>
                </div>
            </div>
        </footer>
    );

    return (
        <div className="min-h-screen font-sans selection:bg-lime-900 selection:text-lime-200" style={{ backgroundColor: theme.colors.bg }}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Urbanist:wght@300;400;500;600;700;800;900&display=swap');
        body { font-family: 'Urbanist', sans-serif; }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: ${theme.colors.bg}; }
        ::-webkit-scrollbar-thumb { background: #1c211e; border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: #2a332e; }
      `}</style>
            <Navbar />
            <Hero />
            <IntegrationsLogos />
            <FeaturesGrid />
            <UseCaseSlider />
            <CTAFooter />
        </div>
    );
};

export default LandingPage4;

