import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence, useInView } from "framer-motion";
import {
    TrendingUp, Shield, Zap, Globe, ArrowRight, ChevronDown,
    BarChart3, Users, Award, Star, CheckCircle, Menu, X,
    DollarSign, PieChart, Lock, Bell, LineChart, Briefcase,
    ChevronRight, Play, Sparkles, Target, Clock, Layers
} from "lucide-react";

const NAV_LINKS = ["Home", "About", "Services", "Portfolio", "Blog", "Contact"];

const STATS = [
    { value: "₹2.4B+", label: "Assets Under Management", desc: "Diversified across global markets", icon: DollarSign },
    { value: "98%", label: "Client Satisfaction", desc: "Based on annual surveys", icon: Star },
    { value: "15+", label: "Years of Excellence", desc: "Proven track record since 2009", icon: Award },
    { value: "50K+", label: "Active Investors", desc: "Growing community worldwide", icon: Users },
];

const SERVICES = [
    {
        icon: TrendingUp,
        title: "Smart Portfolio Management",
        desc: "AI-driven strategies that maximize returns while minimizing risk exposure across diversified asset classes.",
        tag: "Popular",
    },
    {
        icon: Shield,
        title: "Risk-Hedged Investments",
        desc: "Advanced risk models protect your capital during market volatility with dynamic rebalancing.",
        tag: null,
    },
    {
        icon: Globe,
        title: "Global Market Access",
        desc: "Invest in 50+ global markets including equities, bonds, commodities, and digital assets.",
        tag: "New",
    },
    {
        icon: BarChart3,
        title: "Quantitative Analytics",
        desc: "Real-time data insights powered by machine learning algorithms and predictive modeling.",
        tag: null,
    },
    {
        icon: PieChart,
        title: "Wealth Planning",
        desc: "Holistic financial planning tailored to your goals — retirement, education, or legacy building.",
        tag: null,
    },
    {
        icon: Zap,
        title: "Algorithmic Trading",
        desc: "High-frequency trading bots execute strategies with precision, speed, and zero emotional bias.",
        tag: "Beta",
    },
];

const PLANS = [
    {
        name: "Starter",
        price: "₹999",
        period: "/month",
        desc: "Perfect for first-time investors",
        features: ["Up to ₹5L portfolio", "Basic analytics dashboard", "Email support", "2 managed funds", "Monthly reports"],
        cta: "Start Free Trial",
        highlight: false,
    },
    {
        name: "Growth",
        price: "₹3,499",
        period: "/month",
        desc: "For serious wealth builders",
        features: ["Up to ₹50L portfolio", "Advanced AI analytics", "Priority 24/7 support", "Unlimited funds", "Weekly reports", "Tax optimization", "Dedicated advisor"],
        cta: "Get Started",
        highlight: true,
    },
    {
        name: "Elite",
        price: "Custom",
        period: "",
        desc: "Institutional-grade solutions",
        features: ["Unlimited portfolio", "Custom AI strategies", "White-glove service", "API access", "Daily reports", "Family office support", "Board advisory"],
        cta: "Contact Us",
        highlight: false,
    },
];

const TESTIMONIALS = [
    {
        name: "Riya Sharma",
        role: "Entrepreneur, Mumbai",
        text: "VaultX transformed my approach to investing. My portfolio grew 34% in 18 months with strategies I never would have discovered alone.",
        avatar: "RS",
        rating: 5,
    },
    {
        name: "Arjun Mehta",
        role: "CTO, Bangalore",
        text: "The algorithmic trading feature is phenomenal. It operates 24/7, captures micro-opportunities, and the returns speak for themselves.",
        avatar: "AM",
        rating: 5,
    },
    {
        name: "Priya Nair",
        role: "Doctor, Chennai",
        text: "As someone with zero finance background, VaultX's AI advisor made wealth-building genuinely simple and incredibly effective.",
        avatar: "PN",
        rating: 5,
    },
];

const PORTFOLIO_ITEMS = [
    { sector: "Technology", alloc: 32, return: "+28.4%", color: "#a855f7" },
    { sector: "Healthcare", alloc: 18, return: "+14.2%", color: "#6366f1" },
    { sector: "Real Estate", alloc: 22, return: "+19.8%", color: "#8b5cf6" },
    { sector: "Digital Assets", alloc: 14, return: "+67.3%", color: "#c084fc" },
    { sector: "Commodities", alloc: 14, return: "+9.1%", color: "#7c3aed" },
];

const FAQS = [
    { q: "What is the minimum investment amount?", a: "You can start investing with as little as ₹10,000. Our Starter plan supports portfolios up to ₹5 lakhs, making it accessible for everyone." },
    { q: "How does VaultX protect my funds?", a: "Your funds are held in SEBI-regulated custodian accounts, insured up to ₹5 crore. We use bank-grade 256-bit encryption across all transactions." },
    { q: "Can I withdraw my investments anytime?", a: "Yes. Liquid investments can be withdrawn within 2-3 business days. Long-term locked instruments have their terms clearly stated upfront." },
    { q: "How are returns calculated and taxed?", a: "Returns are calculated based on NAV for mutual funds and market price for equities. Our platform provides auto-generated tax reports for easy ITR filing." },
];

function FadeInSection({ children, delay = 0, className = "" }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });
    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

function GlowOrb({ className }) {
    return <div className={`absolute rounded-full blur-[120px] opacity-20 pointer-events-none ${className}`} />;
}

export default function LandingPage1() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeTab, setActiveTab] = useState(0);
    const [openFaq, setOpenFaq] = useState(null);
    const { scrollY } = useScroll();
    const navBg = useTransform(scrollY, [0, 80], ["rgba(3,0,20,0)", "rgba(3,0,20,0.95)"]);

    return (
        <div className="bg-[#030014] text-white font-sans overflow-x-hidden">
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');
        * { font-family: 'DM Sans', sans-serif; }
        h1, h2, h3, .syne { font-family: 'Syne', sans-serif; }
        .glow-text { text-shadow: 0 0 80px rgba(168,85,247,0.5); }
        .card-border { border: 1px solid rgba(168,85,247,0.15); }
        .card-border:hover { border-color: rgba(168,85,247,0.4); }
        .gradient-text {
          background: linear-gradient(135deg, #e879f9 0%, #a855f7 40%, #6366f1 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero-gradient {
          background: radial-gradient(ellipse 80% 60% at 50% -10%, rgba(139,92,246,0.25) 0%, transparent 70%);
        }
        .ticker-track {
          display: flex;
          animation: ticker 30s linear infinite;
          white-space: nowrap;
        }
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .noise::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          opacity: 0.4;
        }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #030014; }
        ::-webkit-scrollbar-thumb { background: #7c3aed; border-radius: 4px; }
      `}</style>

            {/* ANNOUNCEMENT BAR */}
            <div className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white text-xs py-2 px-4 text-center tracking-wider">
                🚀 <strong>LIMITED OFFER:</strong> Get 3 months FREE on Growth plan — <span className="underline cursor-pointer">Claim Now →</span>
            </div>

            {/* NAVBAR */}
            <motion.nav
                style={{ backgroundColor: navBg }}
                className="fixed top-6 left-0 right-0 z-50 mx-auto max-w-7xl px-6"
            >
                <div className="backdrop-blur-xl bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-indigo-600 rounded-lg flex items-center justify-center">
                            <TrendingUp size={16} className="text-white" />
                        </div>
                        <span className="syne font-800 text-xl tracking-tight">VaultX</span>
                    </div>
                    <ul className="hidden md:flex items-center gap-8">
                        {NAV_LINKS.map((l) => (
                            <li key={l}>
                                <a href="#" className="text-sm text-white/60 hover:text-white transition-colors">{l}</a>
                            </li>
                        ))}
                    </ul>
                    <div className="hidden md:flex items-center gap-3">
                        <button className="text-sm text-white/70 hover:text-white px-4 py-2 transition-colors">Sign In</button>
                        <button className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-200 shadow-lg shadow-violet-900/40">
                            Get Started
                        </button>
                    </div>
                    <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
                        {menuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
                <AnimatePresence>
                    {menuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="mt-2 backdrop-blur-xl bg-[#0a0020]/95 border border-white/10 rounded-2xl px-6 py-6"
                        >
                            {NAV_LINKS.map((l) => (
                                <a key={l} href="#" className="block py-3 text-white/70 hover:text-white border-b border-white/5 last:border-0">{l}</a>
                            ))}
                            <button className="mt-4 w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-sm font-medium px-5 py-3 rounded-xl">
                                Get Started
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.nav>

            {/* HERO */}
            <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden noise">
                <div className="hero-gradient absolute inset-0" />
                <GlowOrb className="w-96 h-96 bg-violet-600 top-1/4 left-1/4 -translate-x-1/2" />
                <GlowOrb className="w-80 h-80 bg-indigo-600 top-1/3 right-1/4 translate-x-1/2" />
                <GlowOrb className="w-64 h-64 bg-purple-800 bottom-1/4 left-1/2" />

                {/* Floating grid lines */}
                <div className="absolute inset-0 opacity-[0.03]" style={{
                    backgroundImage: "linear-gradient(rgba(168,85,247,1) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,1) 1px, transparent 1px)",
                    backgroundSize: "60px 60px"
                }} />

                <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 bg-violet-950/60 border border-violet-500/30 rounded-full px-4 py-2 text-sm text-violet-300 mb-8"
                    >
                        <Sparkles size={14} />
                        <span>AI-Powered Investment Platform</span>
                        <span className="bg-violet-500/30 text-violet-200 text-xs px-2 py-0.5 rounded-full">v2.0</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="syne text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[0.95] tracking-tight mb-6 glow-text"
                    >
                        We Redefine<br />
                        <span className="gradient-text">The Boundaries</span><br />
                        Of Wealth
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
                    >
                        Intelligent portfolios. Algorithmic precision. Unmatched returns.
                        VaultX brings institutional-grade investment strategies to every investor.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.45 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
                    >
                        <button className="group flex items-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-medium px-8 py-4 rounded-2xl text-base transition-all duration-200 shadow-2xl shadow-violet-900/50">
                            Start Investing Now
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="flex items-center gap-2 border border-white/15 hover:border-white/30 text-white/70 hover:text-white font-medium px-8 py-4 rounded-2xl text-base transition-all duration-200 backdrop-blur-sm">
                            <Play size={16} className="text-violet-400" fill="currentColor" />
                            Watch Demo
                        </button>
                    </motion.div>

                    {/* Live stats bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.6 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
                    >
                        {[
                            { label: "NIFTY 50", val: "22,147", chg: "+1.2%" },
                            { label: "SENSEX", val: "73,088", chg: "+0.9%" },
                            { label: "Portfolio Avg", val: "₹4.2L", chg: "+34%" },
                            { label: "Active Users", val: "50,421", chg: "Online" },
                        ].map((item) => (
                            <div key={item.label} className="bg-white/[0.04] border border-white/8 rounded-xl px-4 py-3 text-left backdrop-blur-sm">
                                <div className="text-white/40 text-xs mb-1">{item.label}</div>
                                <div className="syne font-bold text-base text-white">{item.val}</div>
                                <div className="text-green-400 text-xs font-medium">{item.chg}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                <motion.div
                    animate={{ y: [0, 12, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
                >
                    <ChevronDown size={24} />
                </motion.div>
            </section>

            {/* TICKER */}
            <div className="border-y border-white/5 py-4 overflow-hidden bg-white/[0.02]">
                <div className="ticker-track">
                    {[...Array(2)].map((_, i) => (
                        <div key={i} className="flex items-center gap-12 px-6">
                            {["RELIANCE +2.1%", "TCS +1.4%", "HDFC -0.3%", "INFOSYS +3.2%", "BAJFINANCE +1.8%", "WIPRO +0.7%", "ICICIBANK +1.1%", "TATAMOTORS +4.3%", "ADANIPORTS +2.6%", "HCLTECH +1.9%"].map((t) => (
                                <span key={t} className="text-sm font-medium text-white/40 whitespace-nowrap">
                                    <span className={t.includes("+") ? "text-green-400" : "text-red-400"}>●</span> {t}
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            {/* TRUSTED BY */}
            <section className="py-16 px-6">
                <div className="max-w-6xl mx-auto text-center">
                    <FadeInSection>
                        <p className="text-white/30 text-sm tracking-widest uppercase mb-8">Trusted By 50,000+ Investors & Business Owners</p>
                        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-30">
                            {["Goldman•Sachs", "Morgan•Stanley", "HDFC•Bank", "Zerodha", "Groww", "Angel•One", "ICICI•Direct"].map((b) => (
                                <span key={b} className="syne font-semibold text-lg tracking-tight text-white">{b}</span>
                            ))}
                        </div>
                    </FadeInSection>
                </div>
            </section>

            {/* STATS */}
            <section className="py-24 px-6 relative">
                <GlowOrb className="w-96 h-96 bg-violet-700 top-0 left-0 -translate-x-1/2" />
                <div className="max-w-6xl mx-auto">
                    <FadeInSection>
                        <div className="text-center mb-16">
                            <span className="text-violet-400 text-sm tracking-widest uppercase font-medium">By The Numbers</span>
                            <h2 className="syne text-4xl md:text-5xl font-extrabold mt-3">
                                AI-Driven Insights For<br />
                                <span className="gradient-text">Superior Returns</span>
                            </h2>
                        </div>
                    </FadeInSection>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {STATS.map((s, i) => (
                            <FadeInSection key={s.label} delay={i * 0.1}>
                                <div className="card-border bg-white/[0.03] rounded-2xl p-6 hover:bg-white/[0.06] transition-all duration-300 backdrop-blur-sm">
                                    <div className="w-10 h-10 bg-violet-500/10 rounded-xl flex items-center justify-center mb-4">
                                        <s.icon size={20} className="text-violet-400" />
                                    </div>
                                    <div className="syne text-3xl md:text-4xl font-extrabold gradient-text mb-1">{s.value}</div>
                                    <div className="text-white font-medium text-sm mb-1">{s.label}</div>
                                    <div className="text-white/40 text-xs">{s.desc}</div>
                                </div>
                            </FadeInSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* ABOUT / INNOVATION */}
            <section className="py-24 px-6">
                <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                    <FadeInSection>
                        {/* Visual card */}
                        <div className="relative">
                            <div className="card-border bg-gradient-to-br from-violet-950/60 to-indigo-950/40 rounded-3xl p-8 backdrop-blur-sm">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 bg-violet-600 rounded-xl flex items-center justify-center">
                                        <BarChart3 size={20} />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-sm">Portfolio Performance</div>
                                        <div className="text-white/40 text-xs">Last 12 months</div>
                                    </div>
                                    <span className="ml-auto bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded-full font-medium">+34.2%</span>
                                </div>
                                {/* Fake chart bars */}
                                <div className="flex items-end gap-2 h-32 mb-4">
                                    {[40, 55, 45, 70, 60, 85, 75, 90, 80, 95, 88, 100].map((h, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ height: 0 }}
                                            animate={{ height: `${h}%` }}
                                            transition={{ duration: 0.6, delay: 0.4 + i * 0.05 }}
                                            className="flex-1 rounded-t-md"
                                            style={{ background: `linear-gradient(to top, #7c3aed, #a855f7${i % 3 === 0 ? "" : "80"})` }}
                                        />
                                    ))}
                                </div>
                                <div className="flex justify-between text-white/30 text-xs">
                                    {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(m => <span key={m}>{m}</span>)}
                                </div>
                            </div>
                            {/* Floating badge */}
                            <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl px-5 py-3 shadow-xl shadow-violet-900/50">
                                <div className="text-xs text-white/70">Verified Members</div>
                                <div className="syne font-bold text-lg">520,000+</div>
                            </div>
                            <div className="absolute -top-4 -left-4 bg-[#0d0025] border border-violet-500/30 rounded-2xl px-4 py-3">
                                <div className="text-xs text-white/50">Avg. Annual Return</div>
                                <div className="syne font-bold text-green-400 text-lg">+28.6%</div>
                            </div>
                        </div>
                    </FadeInSection>

                    <FadeInSection delay={0.2}>
                        <span className="text-violet-400 text-sm tracking-widest uppercase font-medium">Who We Are</span>
                        <h2 className="syne text-4xl md:text-5xl font-extrabold mt-3 mb-6 leading-tight">
                            Leading Innovation<br />
                            With <span className="gradient-text">Artificial Intelligence</span>
                        </h2>
                        <p className="text-white/50 mb-8 leading-relaxed">
                            VaultX bridges the gap between institutional finance and everyday investors.
                            Our AI engine analyzes millions of data points to craft personalized strategies
                            that evolve with markets — so your wealth never stands still.
                        </p>
                        <div className="space-y-4">
                            {[
                                { icon: Target, title: "AI-Based Portfolio Optimization", desc: "Dynamic asset allocation driven by real-time market signals." },
                                { icon: Shield, title: "Risk-Adjusted Returns", desc: "Sophisticated hedging keeps your capital safe during downturns." },
                                { icon: Layers, title: "Custom Investment Algorithms", desc: "Personalized quant models built around your unique goals." },
                            ].map((item) => (
                                <div key={item.title} className="flex items-start gap-4 p-4 border border-white/8 hover:border-violet-500/30 rounded-2xl transition-all duration-200 bg-white/[0.02]">
                                    <div className="w-9 h-9 bg-violet-500/10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <item.icon size={16} className="text-violet-400" />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-sm mb-1">{item.title}</div>
                                        <div className="text-white/40 text-xs">{item.desc}</div>
                                    </div>
                                    <ChevronRight size={16} className="text-white/20 ml-auto flex-shrink-0 mt-1" />
                                </div>
                            ))}
                        </div>
                    </FadeInSection>
                </div>
            </section>

            {/* SERVICES */}
            <section className="py-24 px-6 relative">
                <GlowOrb className="w-96 h-96 bg-indigo-700 bottom-0 right-0 translate-x-1/2" />
                <div className="max-w-6xl mx-auto">
                    <FadeInSection className="text-center mb-16">
                        <span className="text-violet-400 text-sm tracking-widest uppercase font-medium">What We Offer</span>
                        <h2 className="syne text-4xl md:text-5xl font-extrabold mt-3">
                            VaultX Powers Your<br />
                            <span className="gradient-text">Financial Future</span>
                        </h2>
                        <p className="text-white/40 mt-4 max-w-xl mx-auto">Six powerful pillars of intelligent investing, designed to compound your wealth over time.</p>
                    </FadeInSection>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {SERVICES.map((s, i) => (
                            <FadeInSection key={s.title} delay={i * 0.08}>
                                <div className="group card-border bg-white/[0.03] hover:bg-violet-950/30 rounded-2xl p-6 transition-all duration-300 cursor-pointer h-full backdrop-blur-sm">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="w-11 h-11 bg-gradient-to-br from-violet-500/20 to-indigo-500/20 group-hover:from-violet-500/40 group-hover:to-indigo-500/40 rounded-xl flex items-center justify-center transition-all">
                                            <s.icon size={20} className="text-violet-400" />
                                        </div>
                                        {s.tag && (
                                            <span className="text-xs font-medium px-2 py-1 rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/20">
                                                {s.tag}
                                            </span>
                                        )}
                                    </div>
                                    <h3 className="syne font-bold text-base mb-2">{s.title}</h3>
                                    <p className="text-white/40 text-sm leading-relaxed">{s.desc}</p>
                                    <div className="mt-4 flex items-center gap-2 text-violet-400 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                                        Learn more <ArrowRight size={12} />
                                    </div>
                                </div>
                            </FadeInSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* PORTFOLIO ALLOCATION */}
            <section className="py-24 px-6">
                <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                    <FadeInSection delay={0.1}>
                        <span className="text-violet-400 text-sm tracking-widest uppercase font-medium">Asset Allocation</span>
                        <h2 className="syne text-4xl md:text-5xl font-extrabold mt-3 mb-6">
                            Diversified For<br />
                            <span className="gradient-text">Maximum Growth</span>
                        </h2>
                        <p className="text-white/40 mb-8 leading-relaxed">
                            Our model portfolio distributes capital across high-conviction sectors,
                            rebalanced quarterly by our AI to capture emerging opportunities and limit concentration risk.
                        </p>
                        <div className="space-y-3">
                            {PORTFOLIO_ITEMS.map((item, i) => (
                                <FadeInSection key={item.sector} delay={0.1 + i * 0.07}>
                                    <div className="flex items-center gap-4">
                                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: item.color }} />
                                        <div className="flex-1">
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="font-medium">{item.sector}</span>
                                                <span className="text-green-400 font-medium text-xs">{item.return}</span>
                                            </div>
                                            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${item.alloc * 2.5}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 0.8, delay: 0.2 + i * 0.07 }}
                                                    className="h-full rounded-full"
                                                    style={{ background: item.color }}
                                                />
                                            </div>
                                        </div>
                                        <span className="text-white/30 text-xs w-10 text-right">{item.alloc}%</span>
                                    </div>
                                </FadeInSection>
                            ))}
                        </div>
                    </FadeInSection>

                    <FadeInSection>
                        <div className="card-border bg-white/[0.03] rounded-3xl p-8 backdrop-blur-sm">
                            <div className="flex items-center gap-2 mb-6">
                                <Briefcase size={18} className="text-violet-400" />
                                <span className="syne font-bold">Growth Plan Portfolio Snapshot</span>
                            </div>
                            <div className="space-y-4">
                                {[
                                    { name: "NIFTY 50 Index Fund", val: "₹1,24,350", chg: "+18.2%", type: "Equity" },
                                    { name: "US Tech ETF (INR)", val: "₹82,000", chg: "+31.7%", type: "Global" },
                                    { name: "Gold BeES", val: "₹45,000", chg: "+9.4%", type: "Commodity" },
                                    { name: "NiftyBees REITs", val: "₹60,000", chg: "+14.1%", type: "Real Estate" },
                                    { name: "Crypto Index Fund", val: "₹30,000", chg: "+67.3%", type: "Digital" },
                                ].map((item) => (
                                    <div key={item.name} className="flex items-center justify-between p-3 bg-white/[0.03] rounded-xl border border-white/5 hover:border-violet-500/20 transition-colors">
                                        <div>
                                            <div className="text-sm font-medium">{item.name}</div>
                                            <div className="text-xs text-white/30">{item.type}</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm font-medium">{item.val}</div>
                                            <div className="text-green-400 text-xs">{item.chg}</div>
                                        </div>
                                    </div>
                                ))}
                                <div className="pt-4 border-t border-white/10 flex justify-between">
                                    <span className="text-white/50 text-sm">Total Portfolio Value</span>
                                    <div className="text-right">
                                        <span className="syne font-bold text-lg gradient-text">₹3,41,350</span>
                                        <div className="text-green-400 text-xs">+24.6% overall</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </FadeInSection>
                </div>
            </section>

            {/* PRICING */}
            <section className="py-24 px-6 relative">
                <GlowOrb className="w-[500px] h-[500px] bg-violet-800 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                <div className="max-w-6xl mx-auto relative z-10">
                    <FadeInSection className="text-center mb-16">
                        <span className="text-violet-400 text-sm tracking-widest uppercase font-medium">Pricing Plans</span>
                        <h2 className="syne text-4xl md:text-5xl font-extrabold mt-3">
                            Invest Smarter,<br />
                            <span className="gradient-text">At Any Scale</span>
                        </h2>
                    </FadeInSection>
                    <div className="grid md:grid-cols-3 gap-6 items-stretch">
                        {PLANS.map((plan, i) => (
                            <FadeInSection key={plan.name} delay={i * 0.12}>
                                <div className={`relative rounded-3xl p-8 h-full flex flex-col transition-all duration-300 ${plan.highlight
                                    ? "bg-gradient-to-b from-violet-900/80 to-indigo-900/60 border-2 border-violet-500/50 shadow-2xl shadow-violet-900/50"
                                    : "card-border bg-white/[0.03] hover:bg-white/[0.05]"
                                    }`}>
                                    {plan.highlight && (
                                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-600 to-indigo-600 text-xs font-semibold px-4 py-1 rounded-full">
                                            Most Popular
                                        </div>
                                    )}
                                    <div>
                                        <div className="syne font-bold text-lg mb-1">{plan.name}</div>
                                        <div className="text-white/40 text-sm mb-5">{plan.desc}</div>
                                        <div className="flex items-end gap-1 mb-6">
                                            <span className="syne text-4xl font-extrabold">{plan.price}</span>
                                            <span className="text-white/40 text-sm mb-1">{plan.period}</span>
                                        </div>
                                        <ul className="space-y-3 mb-8">
                                            {plan.features.map((f) => (
                                                <li key={f} className="flex items-center gap-3 text-sm text-white/70">
                                                    <CheckCircle size={15} className={plan.highlight ? "text-violet-400" : "text-white/30"} />
                                                    {f}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <button className={`mt-auto w-full py-3.5 rounded-2xl font-medium text-sm transition-all duration-200 ${plan.highlight
                                        ? "bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-violet-900/50"
                                        : "border border-white/15 hover:border-white/30 text-white/70 hover:text-white"
                                        }`}>
                                        {plan.cta}
                                    </button>
                                </div>
                            </FadeInSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* TESTIMONIALS */}
            <section className="py-24 px-6">
                <div className="max-w-6xl mx-auto">
                    <FadeInSection className="text-center mb-16">
                        <span className="text-violet-400 text-sm tracking-widest uppercase font-medium">Investor Stories</span>
                        <h2 className="syne text-4xl md:text-5xl font-extrabold mt-3">
                            Wealth Built By<br />
                            <span className="gradient-text">Real People</span>
                        </h2>
                    </FadeInSection>
                    <div className="grid md:grid-cols-3 gap-6">
                        {TESTIMONIALS.map((t, i) => (
                            <FadeInSection key={t.name} delay={i * 0.1}>
                                <div className="card-border bg-white/[0.03] rounded-2xl p-6 hover:bg-violet-950/20 transition-all duration-300 h-full backdrop-blur-sm">
                                    <div className="flex gap-1 mb-4">
                                        {Array(t.rating).fill(0).map((_, j) => <Star key={j} size={14} fill="#a855f7" className="text-violet-400" />)}
                                    </div>
                                    <p className="text-white/60 text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-full flex items-center justify-center syne font-bold text-sm">
                                            {t.avatar}
                                        </div>
                                        <div>
                                            <div className="font-semibold text-sm">{t.name}</div>
                                            <div className="text-white/40 text-xs">{t.role}</div>
                                        </div>
                                    </div>
                                </div>
                            </FadeInSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="py-24 px-6">
                <div className="max-w-6xl mx-auto">
                    <FadeInSection className="text-center mb-16">
                        <span className="text-violet-400 text-sm tracking-widest uppercase font-medium">Simple Process</span>
                        <h2 className="syne text-4xl md:text-5xl font-extrabold mt-3">
                            Revolutionizing How India<br />
                            <span className="gradient-text">Builds Wealth</span>
                        </h2>
                    </FadeInSection>
                    <div className="grid md:grid-cols-4 gap-6 relative">
                        <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-px bg-gradient-to-r from-violet-500/30 via-indigo-500/30 to-violet-500/30" />
                        {[
                            { step: "01", icon: Users, title: "Create Account", desc: "Sign up in 2 minutes. KYC-verified in under 24 hours." },
                            { step: "02", icon: Target, title: "Set Your Goals", desc: "Tell our AI your risk appetite, timeline, and targets." },
                            { step: "03", icon: PieChart, title: "Auto Invest", desc: "Your personalized portfolio is built and deployed instantly." },
                            { step: "04", icon: TrendingUp, title: "Watch It Grow", desc: "Track real-time returns and let AI optimize continuously." },
                        ].map((item, i) => (
                            <FadeInSection key={item.step} delay={i * 0.12}>
                                <div className="text-center">
                                    <div className="relative inline-flex">
                                        <div className="w-20 h-20 bg-gradient-to-br from-violet-600/30 to-indigo-600/20 border border-violet-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                            <item.icon size={28} className="text-violet-400" />
                                        </div>
                                        <span className="absolute -top-2 -right-2 syne font-extrabold text-xs text-violet-500 bg-[#030014] border border-violet-500/30 w-6 h-6 rounded-full flex items-center justify-center">{item.step}</span>
                                    </div>
                                    <h3 className="syne font-bold text-base mb-2">{item.title}</h3>
                                    <p className="text-white/40 text-sm">{item.desc}</p>
                                </div>
                            </FadeInSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-24 px-6">
                <div className="max-w-3xl mx-auto">
                    <FadeInSection className="text-center mb-16">
                        <span className="text-violet-400 text-sm tracking-widest uppercase font-medium">FAQ</span>
                        <h2 className="syne text-4xl md:text-5xl font-extrabold mt-3">
                            Questions <span className="gradient-text">Answered</span>
                        </h2>
                    </FadeInSection>
                    <div className="space-y-3">
                        {FAQS.map((faq, i) => (
                            <FadeInSection key={i} delay={i * 0.08}>
                                <div
                                    className="card-border bg-white/[0.03] rounded-2xl overflow-hidden cursor-pointer hover:bg-white/[0.05] transition-all duration-200"
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                >
                                    <div className="flex items-center justify-between px-6 py-4">
                                        <span className="font-medium text-sm pr-4">{faq.q}</span>
                                        <motion.div animate={{ rotate: openFaq === i ? 180 : 0 }} transition={{ duration: 0.2 }}>
                                            <ChevronDown size={18} className="text-violet-400 flex-shrink-0" />
                                        </motion.div>
                                    </div>
                                    <AnimatePresence>
                                        {openFaq === i && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.25 }}
                                            >
                                                <div className="px-6 pb-5 text-white/50 text-sm leading-relaxed border-t border-white/5 pt-4">
                                                    {faq.a}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </FadeInSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 px-6">
                <div className="max-w-4xl mx-auto">
                    <FadeInSection>
                        <div className="relative rounded-3xl overflow-hidden p-12 text-center">
                            <div className="absolute inset-0 bg-gradient-to-br from-violet-900/80 via-indigo-900/60 to-purple-900/80" />
                            <div className="absolute inset-0 opacity-[0.04]" style={{
                                backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
                                backgroundSize: "40px 40px"
                            }} />
                            <GlowOrb className="w-64 h-64 bg-violet-500 top-0 left-0" />
                            <GlowOrb className="w-64 h-64 bg-indigo-500 bottom-0 right-0" />
                            <div className="relative z-10">
                                <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 text-sm mb-6">
                                    <Sparkles size={14} className="text-yellow-400" />
                                    <span>Limited Time Offer — 3 Months Free</span>
                                </div>
                                <h2 className="syne text-4xl md:text-5xl font-extrabold mb-4">
                                    Start Your Wealth Journey<br />Today
                                </h2>
                                <p className="text-white/60 mb-8 max-w-lg mx-auto">
                                    Join 50,000+ investors who trust VaultX to grow their wealth intelligently.
                                    No lock-ins. No hidden fees. Just results.
                                </p>
                                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                    <button className="group flex items-center gap-2 bg-white text-violet-900 hover:bg-white/90 font-semibold px-8 py-4 rounded-2xl transition-all duration-200">
                                        Open Free Account
                                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                    <button className="text-white/60 hover:text-white px-8 py-4 transition-colors text-sm">
                                        Talk to an Advisor →
                                    </button>
                                </div>
                                <p className="text-white/30 text-xs mt-6">SEBI Registered · Bank-grade Security · No Credit Card Required</p>
                            </div>
                        </div>
                    </FadeInSection>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="border-t border-white/8 py-16 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-5 gap-10 mb-12">
                        <div className="md:col-span-2">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-indigo-600 rounded-lg flex items-center justify-center">
                                    <TrendingUp size={16} />
                                </div>
                                <span className="syne font-extrabold text-xl">VaultX</span>
                            </div>
                            <p className="text-white/40 text-sm mb-5 max-w-xs leading-relaxed">
                                Intelligent investing powered by AI. Building generational wealth for every Indian.
                            </p>
                            <div className="flex gap-3">
                                {["Twitter", "LinkedIn", "YouTube", "Discord"].map((s) => (
                                    <div key={s} className="w-8 h-8 bg-white/5 hover:bg-violet-500/20 rounded-lg flex items-center justify-center cursor-pointer transition-colors text-white/40 hover:text-white text-xs">
                                        {s[0]}
                                    </div>
                                ))}
                            </div>
                        </div>
                        {[
                            { title: "Products", links: ["Portfolio Manager", "Algo Trading", "SIP Plans", "Tax Optimizer", "Wealth Reports"] },
                            { title: "Company", links: ["About Us", "Careers", "Press Kit", "Partners", "Blog"] },
                            { title: "Legal", links: ["Privacy Policy", "Terms of Use", "Cookie Policy", "SEBI Disclosures", "Grievance"] },
                        ].map((col) => (
                            <div key={col.title}>
                                <div className="syne font-bold text-sm mb-4">{col.title}</div>
                                <ul className="space-y-2.5">
                                    {col.links.map((l) => (
                                        <li key={l}><a href="#" className="text-white/40 hover:text-white text-sm transition-colors">{l}</a></li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <p className="text-white/25 text-xs">© 2025 VaultX Technologies Pvt. Ltd. SEBI Reg: INZ000000000. All rights reserved.</p>
                        <p className="text-white/20 text-xs">Investments are subject to market risks. Please read all scheme-related documents carefully.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}