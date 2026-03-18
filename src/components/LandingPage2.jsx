import { useState, useEffect, useRef } from "react";
import {
    FaBitcoin, FaEthereum, FaGlobe, FaShieldAlt, FaBolt,
    FaChartLine, FaRocket, FaTwitter, FaTelegram, FaInstagram,
    FaLinkedin, FaCheckCircle, FaBars, FaTimes, FaArrowRight,
    FaPlay, FaUsers, FaStar, FaLock, FaCog, FaBell
} from "react-icons/fa";
import { SiBinance, SiSolana, SiPolkadot, SiRipple, SiCardano } from "react-icons/si";
import { MdAutoGraph, MdSecurity, MdSpeed, MdInsights } from "react-icons/md";
import { HiOutlineChip } from "react-icons/hi";
import { TbBrandTelegram } from "react-icons/tb";

const FloatingOrb = ({ className }) => (
    <div className={`absolute rounded-full blur-3xl opacity-20 animate-pulse ${className}`} />
);

const GlowCard = ({ children, className = "" }) => (
    <div className={`relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-purple-500/40 transition-all duration-500 hover:bg-white/8 group ${className}`}>
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {children}
    </div>
);

const CryptoIcon = ({ icon: Icon, color, size = "w-10 h-10", bg }) => (
    <div className={`${size} ${bg} rounded-full flex items-center justify-center shadow-lg`}>
        <Icon className={`${color} text-lg`} />
    </div>
);

const StatBadge = ({ icon: Icon, label, value }) => (
    <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3 backdrop-blur-sm">
        <div className="w-8 h-8 bg-purple-600/30 rounded-lg flex items-center justify-center">
            <Icon className="text-purple-400 text-sm" />
        </div>
        <div>
            <div className="text-white font-bold text-sm">{value}</div>
            <div className="text-gray-400 text-xs">{label}</div>
        </div>
    </div>
);

export default function LandingPage2() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeFeature, setActiveFeature] = useState(0);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveFeature(prev => (prev + 1) % 3);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const coins = [
        { icon: FaBitcoin, color: "text-orange-400", bg: "bg-orange-500/20", name: "BTC", price: "$67,234", change: "+2.4%" },
        { icon: FaEthereum, color: "text-blue-400", bg: "bg-blue-500/20", name: "ETH", price: "$3,456", change: "+1.8%" },
        { icon: SiBinance, color: "text-yellow-400", bg: "bg-yellow-500/20", name: "BNB", price: "$412", change: "+3.2%" },
        { icon: SiSolana, color: "text-purple-400", bg: "bg-purple-500/20", name: "SOL", price: "$189", change: "+5.1%" },
        { icon: SiPolkadot, color: "text-pink-400", bg: "bg-pink-500/20", name: "DOT", price: "$8.23", change: "+0.9%" },
        { icon: SiCardano, color: "text-teal-400", bg: "bg-teal-500/20", name: "ADA", price: "$0.52", change: "+1.3%" },
    ];

    const features = [
        {
            icon: MdSpeed,
            title: "Lightning Execution",
            desc: "Trade instantly, anytime. Execute your trades in milliseconds with our ultra-fast engine. Whether you're scalping or swing trading, Trando ensures zero delays.",
        },
        {
            icon: MdInsights,
            title: "Smart Insight",
            desc: "AI-Powered Market Analysis. Stay ahead of the curve with real-time analytics driven by AI. Trando predicts market trends, highlights opportunities.",
        },
        {
            icon: MdSecurity,
            title: "Total Control",
            desc: "Secure. Transparent. Yours. We protect your data, your assets, your trades. You make full control over your decisions and full command of your portfolio.",
        },
    ];

    const strategies = [
        { icon: MdAutoGraph, title: "Predictive Insights", desc: "Advanced forecasting models that adapt to market conditions in real-time." },
        { icon: FaBell, title: "Automated Signals", desc: "Get notified instantly when your pre-set trading conditions are met." },
        { icon: FaCog, title: "Continuous Optimization", desc: "Strategies that learn and improve based on market performance data." },
        { icon: FaChartLine, title: "Monitor the Market", desc: "Track over 10K tradeable assets on AI analytics to never miss an opportunity." },
    ];

    return (
        <div className="min-h-screen bg-[#080810] text-white overflow-x-hidden font-sans">
            {/* Background Orbs */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <FloatingOrb className="w-96 h-96 bg-purple-600 top-0 left-1/4" />
                <FloatingOrb className="w-80 h-80 bg-violet-800 top-1/3 right-0" />
                <FloatingOrb className="w-64 h-64 bg-indigo-700 bottom-1/4 left-0" />
                <FloatingOrb className="w-72 h-72 bg-purple-900 bottom-0 right-1/4" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(88,28,220,0.08)_0%,transparent_70%)]" />
            </div>

            {/* Navbar */}
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-[#080810]/90 backdrop-blur-xl border-b border-white/5" : ""}`}>
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                            <HiOutlineChip className="text-white text-lg" />
                        </div>
                        <span className="text-xl font-bold tracking-tight">Trando</span>
                    </div>

                    <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
                        {["Home", "Trade", "Tools", "Features"].map(item => (
                            <a key={item} href="#" className="hover:text-white hover:text-purple-300 transition-colors">{item}</a>
                        ))}
                    </div>

                    <div className="hidden md:flex items-center gap-3">
                        <button className="text-sm text-gray-300 hover:text-white transition-colors px-4 py-2">Sign In</button>
                        <button className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 shadow-lg shadow-purple-900/40 flex items-center gap-2">
                            Try Trando <FaArrowRight className="text-xs" />
                        </button>
                    </div>

                    <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
                        {menuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>

                {menuOpen && (
                    <div className="md:hidden bg-[#0d0d1a] border-t border-white/5 px-6 py-4 flex flex-col gap-4 text-sm">
                        {["Home", "Trade", "Tools", "Features"].map(item => (
                            <a key={item} href="#" className="text-gray-300 hover:text-white">{item}</a>
                        ))}
                        <button className="bg-gradient-to-r from-purple-600 to-violet-600 text-white font-semibold px-5 py-2.5 rounded-full mt-2">
                            Try Trando
                        </button>
                    </div>
                )}
            </nav>

            {/* Hero Section */}
            <section className="relative z-10 pt-32 pb-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left Content */}
                        <div>
                            <div className="inline-flex items-center gap-2 bg-purple-600/15 border border-purple-500/25 rounded-full px-4 py-2 text-sm text-purple-300 mb-8">
                                <div className="w-2 h-2 bg-purple-400 rounded-full animate-ping" />
                                Let's Trade with Trando
                            </div>

                            <h1 className="text-5xl lg:text-6xl font-black leading-tight mb-6 tracking-tight">
                                Trade{" "}
                                <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-indigo-400 bg-clip-text text-transparent">
                                    Seamlessly
                                </span>{" "}
                                with Trando
                            </h1>

                            <div className="flex items-center gap-3 mb-6">
                                <div className="flex -space-x-2">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 border-2 border-[#080810]" />
                                    ))}
                                </div>
                                <div>
                                    <div className="text-white font-bold text-sm">Over 2.5M</div>
                                    <div className="text-gray-400 text-xs">Active Users</div>
                                </div>
                            </div>

                            <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-lg">
                                Trade effortlessly on Trando, your trusted cryptocurrency platform. Whether you're new or experienced, Trando provides the tools you need to thrive in the crypto market.
                            </p>

                            <div className="flex flex-wrap gap-4 mb-12">
                                <button className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-2xl shadow-purple-900/50 flex items-center gap-2 text-sm">
                                    Trade Now <FaArrowRight />
                                </button>
                                <button className="flex items-center gap-3 text-white font-semibold text-sm hover:text-purple-300 transition-colors">
                                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/15 hover:bg-purple-600/20 transition-colors">
                                        <FaPlay className="text-xs ml-0.5" />
                                    </div>
                                    Watch Demo
                                </button>
                            </div>

                            {/* Feature Card */}
                            <GlowCard className="p-5 max-w-md">
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <div className="font-bold text-sm text-white">Command Future</div>
                                        <div className="text-xs text-gray-400 mt-1 leading-relaxed">
                                            Future Command is a trading strategy enabling investors to buy or sell contracts for future asset delivery, helping traders speculate on price changes.
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-2 mt-4">
                                    {["Security", "Innovation"].map(tag => (
                                        <span key={tag} className="text-xs bg-purple-600/20 text-purple-300 border border-purple-500/20 rounded-full px-3 py-1">{tag}</span>
                                    ))}
                                </div>
                            </GlowCard>
                        </div>

                        {/* Right - Robot/Coins Visual */}
                        <div className="relative flex justify-center items-center">
                            <div className="relative w-full max-w-md">
                                {/* Central glowing element */}
                                <div className="relative w-[20vw] h-[30vw] mx-auto">
                                    <img src="https://i.pinimg.com/1200x/dc/44/7d/dc447d2550f7849c0621d452710509cf.jpg" alt="" className="h-full w-full rounded-full object-cover object-top" />
                                    <div className="absolute inset-0 bg-gradient-to-br from-purple-600/40 to-violet-800/40 rounded-full blur-2xl" />
                                    {/* <div className="absolute inset-4 bg-gradient-to-br from-purple-700/60 to-indigo-900/60 rounded-full border border-purple-500/30 flex items-center justify-center">
                                        <div className="text-center">
                                            <div className="w-20 h-20 bg-purple-600/30 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-purple-500/30">
                                                <HiOutlineChip className="text-purple-300 text-4xl" />
                                            </div>
                                            <div className="text-purple-300 font-bold">AI Trading</div>
                                            <div className="text-gray-400 text-xs">Powered by ML</div>
                                        </div>
                                    </div> */}
                                </div>

                                {/* Floating coin icons */}
                                <div className="absolute top-0 right-0 animate-bounce" style={{ animationDelay: "0s" }}>
                                    <CryptoIcon icon={FaBitcoin} color="text-orange-400" bg="bg-[#1a1a2e] border border-orange-500/30" size="w-14 h-14" />
                                </div>
                                <div className="absolute top-1/4 left-0 animate-bounce" style={{ animationDelay: "0.5s" }}>
                                    <CryptoIcon icon={FaEthereum} color="text-blue-400" bg="bg-[#1a1a2e] border border-blue-500/30" size="w-12 h-12" />
                                </div>
                                <div className="absolute bottom-1/4 right-0 animate-bounce" style={{ animationDelay: "1s" }}>
                                    <CryptoIcon icon={SiBinance} color="text-yellow-400" bg="bg-[#1a1a2e] border border-yellow-500/30" size="w-12 h-12" />
                                </div>
                                <div className="absolute bottom-0 left-1/4 animate-bounce" style={{ animationDelay: "1.5s" }}>
                                    <CryptoIcon icon={SiSolana} color="text-purple-400" bg="bg-[#1a1a2e] border border-purple-500/30" size="w-10 h-10" />
                                </div>

                                {/* Stat badges */}
                                <div className="absolute -left-8 top-1/2 -translate-y-1/2">
                                    <StatBadge icon={FaGlobe} value="50+" label="Countries Connected" />
                                </div>
                                <div className="absolute -right-8 bottom-10">
                                    <StatBadge icon={FaBitcoin} value="10K+" label="Crypto Assets" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Scrolling ticker */}
            <div className="relative z-10 py-6 overflow-hidden border-y border-white/5 bg-white/2">
                <div className="flex animate-[marquee_25s_linear_infinite] gap-12 whitespace-nowrap">
                    {[...coins, ...coins].map((coin, i) => (
                        <div key={i} className="flex items-center gap-3 shrink-0">
                            <CryptoIcon icon={coin.icon} color={coin.color} bg={coin.bg} size="w-8 h-8" />
                            <span className="font-bold text-sm">{coin.name}</span>
                            <span className="text-gray-300 text-sm">{coin.price}</span>
                            <span className="text-green-400 text-xs font-semibold">{coin.change}</span>
                            <div className="w-px h-6 bg-white/10 ml-4" />
                        </div>
                    ))}
                </div>
            </div>

            {/* Shaping the Future Section */}
            <section className="relative z-10 py-24 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <h2 className="text-4xl lg:text-5xl font-black mb-4">Shaping the Future of Digital Finance</h2>
                    <p className="text-gray-400 text-lg mb-16">We build technology that empowers everyone to participate confidently in the crypto economy.</p>

                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {/* Who We Are */}
                        <GlowCard className="p-8 text-left">
                            <div className="w-12 h-12 bg-purple-600/25 rounded-xl flex items-center justify-center mb-5 border border-purple-500/25">
                                <FaUsers className="text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Who We Are</h3>
                            <p className="text-gray-400 text-sm leading-relaxed mb-5">
                                Trando is a progressive crypto-technology company dedicated to making digital finance accessible, secure, and user-friendly. We empower individuals and businesses with innovative solutions that simplify the complexities of the digital financial landscape.
                            </p>
                            <button className="flex items-center gap-2 text-purple-400 text-sm font-semibold hover:text-purple-300 transition-colors">
                                Learn More <FaArrowRight className="text-xs" />
                            </button>
                        </GlowCard>

                        {/* Video placeholder */}
                        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-purple-900/40 to-violet-900/40 border border-purple-500/20 min-h-[280px] flex items-center justify-center cursor-pointer group">
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-indigo-900/20" />
                            <div className="relative z-10 flex flex-col items-center gap-4">
                                <div className="w-16 h-16 bg-white/15 backdrop-blur rounded-full flex items-center justify-center border border-white/20 group-hover:bg-purple-600/40 transition-all duration-300">
                                    <FaPlay className="text-white text-lg ml-1" />
                                </div>
                                <span className="text-white/60 text-sm">Watch How It Works</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 10K Crypto Assets */}
            <section className="relative z-10 py-24 px-6 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl lg:text-5xl font-black mb-4">
                            10K Crypto Assets Available To Trade
                        </h2>
                        <p className="text-gray-400 text-lg">Explore every potential Crypto Asset with AI Assistance</p>
                    </div>

                    {/* Coin orbit visual */}
                    <div className="relative w-72 h-72 mx-auto mb-16">
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-violet-800/20 rounded-full border border-purple-500/15" />
                        <div className="absolute inset-8 bg-gradient-to-br from-purple-700/30 to-indigo-900/30 rounded-full border border-purple-500/20 flex items-center justify-center">
                            <div className="w-14 h-14 bg-purple-600/30 rounded-2xl flex items-center justify-center border border-purple-500/30">
                                <HiOutlineChip className="text-purple-300 text-3xl" />
                            </div>
                        </div>
                        {coins.slice(0, 5).map((coin, i) => {
                            const angle = (i / 5) * 2 * Math.PI - Math.PI / 2;
                            const x = 50 + 44 * Math.cos(angle);
                            const y = 50 + 44 * Math.sin(angle);
                            return (
                                <div
                                    key={i}
                                    className="absolute transform -translate-x-1/2 -translate-y-1/2"
                                    style={{ left: `${x}%`, top: `${y}%` }}
                                >
                                    <CryptoIcon icon={coin.icon} color={coin.color} bg={`bg-[#0d0d1a] border ${coin.bg.replace('bg-', 'border-').replace('/20', '/40')}`} size="w-11 h-11" />
                                </div>
                            );
                        })}
                    </div>

                    {/* Coin list */}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {coins.map((coin, i) => (
                            <GlowCard key={i} className="p-4 text-center cursor-pointer">
                                <div className="flex justify-center mb-3">
                                    <CryptoIcon icon={coin.icon} color={coin.color} bg={coin.bg} size="w-12 h-12" />
                                </div>
                                <div className="font-bold text-sm">{coin.name}</div>
                                <div className="text-gray-400 text-xs mt-1">{coin.price}</div>
                                <div className="text-green-400 text-xs font-semibold mt-1">{coin.change}</div>
                            </GlowCard>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Traders Choose Trando */}
            <section className="relative z-10 py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-4">
                        <h2 className="text-4xl lg:text-5xl font-black mb-4">Why Traders Choose Trando</h2>
                        <p className="text-gray-400 text-lg mb-16">Trando empowers every trader — from beginner to pro — with precision, speed, and insight</p>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-6">
                        {features.map((feat, i) => (
                            <GlowCard
                                key={i}
                                className={`p-8 cursor-pointer transition-all duration-500 ${activeFeature === i ? "border-purple-500/50 bg-purple-600/8" : ""}`}
                                onClick={() => setActiveFeature(i)}
                            >
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300 ${activeFeature === i ? "bg-purple-600/40 border border-purple-500/40" : "bg-white/5 border border-white/10"}`}>
                                    <feat.icon className={`text-xl ${activeFeature === i ? "text-purple-300" : "text-gray-400"}`} />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{feat.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed mb-5">{feat.desc}</p>
                                <button className="flex items-center gap-2 text-purple-400 text-sm font-semibold hover:text-purple-300 transition-colors">
                                    Show Detail <FaArrowRight className="text-xs" />
                                </button>
                            </GlowCard>
                        ))}
                    </div>
                </div>
            </section>

            {/* Built for Performance */}
            <section className="relative z-10 py-24 px-6 overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="relative rounded-3xl overflow-hidden border border-purple-500/20">
                        {/* Purple glow background */}
                        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d1a] via-purple-950/60 to-[#0d0d1a]" />
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(147,51,234,0.3)_0%,transparent_70%)]" />

                        <div className="relative z-10 p-12 lg:p-20 text-center">
                            <h2 className="text-4xl lg:text-5xl font-black mb-4">Built for Performance, Trusted by Traders</h2>
                            <p className="text-gray-400 text-lg mb-16 max-w-2xl mx-auto">
                                Trando provides traders worldwide with a fast, secure, and intelligent cryptocurrency trading ecosystem. Designed for both new and experienced investors, our technology ensures every transaction is smooth.
                            </p>

                            <div className="flex flex-wrap justify-center gap-8 mb-12">
                                {[
                                    { value: "97.5%", label: "Trading Success Rate", icon: FaCheckCircle },
                                    { value: "10K+", label: "Active Daily Traders", icon: FaUsers },
                                    { value: "50+", label: "Countries Connected", icon: FaGlobe },
                                    { value: "10K+", label: "Crypto Assets", icon: FaBitcoin },
                                ].map((stat, i) => (
                                    <div key={i} className="text-center">
                                        <div className="flex justify-center mb-2">
                                            <stat.icon className="text-purple-400 text-2xl" />
                                        </div>
                                        <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
                                        <div className="text-gray-400 text-sm">{stat.label}</div>
                                    </div>
                                ))}
                            </div>

                            {/* Connection diagram */}
                            <div className="flex items-center justify-center gap-4 flex-wrap">
                                <StatBadge icon={FaGlobe} value="50+" label="Countries Connected" />
                                <div className="flex-1 max-w-32 h-px bg-gradient-to-r from-purple-500 to-transparent hidden md:block" />
                                <div className="w-16 h-16 bg-purple-600/30 rounded-2xl flex items-center justify-center border border-purple-500/40">
                                    <HiOutlineChip className="text-purple-300 text-3xl" />
                                </div>
                                <div className="flex-1 max-w-32 h-px bg-gradient-to-l from-purple-500 to-transparent hidden md:block" />
                                <StatBadge icon={FaBitcoin} value="10K+" label="Crypto Assets" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Smart Strategies */}
            <section className="relative z-10 py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-4xl lg:text-5xl font-black mb-6 leading-tight">
                                Smart Strategies for Every Risk Profile
                            </h2>
                            <p className="text-gray-400 text-lg mb-10">
                                Empowering your investments with intelligent automation and personalized strategies built on real-time market insight.
                            </p>
                            <button className="bg-gradient-to-r from-purple-600 to-violet-600 text-white font-bold px-8 py-4 rounded-full flex items-center gap-2 text-sm hover:shadow-lg hover:shadow-purple-900/50 transition-all duration-300">
                                Get Started <FaArrowRight />
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {strategies.map((strat, i) => (
                                <GlowCard key={i} className="p-6">
                                    <div className="w-10 h-10 bg-purple-600/25 rounded-xl flex items-center justify-center mb-4 border border-purple-500/25">
                                        <strat.icon className="text-purple-400" />
                                    </div>
                                    <h4 className="font-bold text-sm mb-2">{strat.title}</h4>
                                    <p className="text-gray-400 text-xs leading-relaxed">{strat.desc}</p>
                                </GlowCard>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative z-10 py-24 px-6">
                <div className="max-w-4xl mx-auto">
                    <div className="relative rounded-3xl overflow-hidden border border-purple-500/25">
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/60 via-violet-900/40 to-indigo-950/60" />
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(147,51,234,0.3)_0%,transparent_60%)]" />

                        <div className="relative z-10 p-12 lg:p-20 text-center">
                            <h2 className="text-4xl lg:text-5xl font-black mb-6 leading-tight">
                                Redefine the Way You Trade with{" "}
                                <span className="bg-gradient-to-r from-purple-400 to-violet-400 bg-clip-text text-transparent">
                                    Intelligent Market Insights
                                </span>
                            </h2>
                            <p className="text-gray-400 text-lg mb-10">
                                Your personalized dashboard adapts to your strategy — every signal, every move, optimized by AI.
                            </p>
                            <button className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white font-bold px-10 py-4 rounded-full transition-all duration-300 shadow-2xl shadow-purple-900/50 inline-flex items-center gap-2">
                                Try Now <FaRocket />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="relative z-10 border-t border-white/5 py-16 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-5 gap-10 mb-12">
                        {/* Brand */}
                        <div className="md:col-span-2">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                                    <HiOutlineChip className="text-white text-lg" />
                                </div>
                                <span className="text-xl font-bold">Trando</span>
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
                                Transform Market Insights Into Intelligent Growth
                            </p>
                            <div className="flex gap-4">
                                {[FaLinkedin, TbBrandTelegram, FaInstagram, FaTwitter].map((Icon, i) => (
                                    <a key={i} href="#" className="w-9 h-9 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-purple-400 hover:border-purple-500/40 transition-all duration-300">
                                        <Icon className="text-sm" />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Links */}
                        {[
                            { title: "Navigation", links: ["The Solutions", "The Studies", "Blog", "Pricing"] },
                            { title: "Support", links: ["Help Center", "Edge Cases", "Contact Us", "Training"] },
                            { title: "Resources", links: ["Library", "FAQ", "Add to Slack"] },
                        ].map((col, i) => (
                            <div key={i}>
                                <div className="font-bold text-sm mb-4 text-white/80">{col.title}</div>
                                <div className="flex flex-col gap-3">
                                    {col.links.map(link => (
                                        <a key={link} href="#" className="text-gray-400 text-sm hover:text-purple-300 transition-colors">{link}</a>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="text-gray-500 text-sm">© 2025 Trando. All Rights Reserved.</div>
                        <div className="flex gap-6 text-gray-500 text-sm">
                            <a href="#" className="hover:text-purple-300 transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-purple-300 transition-colors">Terms of Service</a>
                        </div>
                    </div>

                    {/* Large watermark */}
                    <div className="text-center mt-8 select-none pointer-events-none">
                        <span className="text-8xl lg:text-9xl font-black text-white/3 tracking-widest">TRANDO</span>
                    </div>
                </div>
            </footer>

            <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
        </div>
    );
}