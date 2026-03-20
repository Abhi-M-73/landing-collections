import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
    FiSearch,
    FiArrowRight,
    FiLayers,
    FiGlobe,
    FiZap,
    FiShield
} from 'react-icons/fi';
import { TfiWallet } from "react-icons/tfi";
import { useState } from 'react';
import {
    FiActivity, FiCode, FiTerminal, FiPlus, FiMinus
} from 'react-icons/fi';
import { SiSolana, SiEthereum, SiPolkadot, SiChainlink } from "react-icons/si";



const LandingPage3 = () => {
    const { scrollYProgress } = useScroll();
    const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

    // --- Animation Variants ---
    const fadeInUp = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
    };

    const [activeTab, setActiveTab] = useState('dev');


    const Roadmap = () => {
        const steps = [
            { phase: "Phase 1", title: "Genesis", status: "Completed", desc: "Core protocol architecture and seed node distribution." },
            { phase: "Phase 2", title: "Ignition", status: "Current", desc: "Public Testnet launch with incentive programs for validators." },
            { phase: "Phase 3", title: "Singularity", status: "Upcoming", desc: "Mainnet activation and cross-chain bridge implementation." },
            { phase: "Phase 4", title: "Expansion", status: "2027", desc: "Global decentralized governance and DAO integration." },
        ];

        return (
            <section className="py-32 px-6 relative overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold text-white mb-16 text-center">Path to Decentralization</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
                        {/* Connecting Line */}
                        <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-y-1/2" />

                        {steps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                className="relative z-10 bg-[#0a0a0a] border border-white/5 p-8 rounded-3xl hover:border-blue-500/50 transition-colors group"
                            >
                                <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border mb-4 inline-block ${step.status === 'Current' ? 'bg-blue-500/20 border-blue-500 text-blue-400' : 'border-white/10 text-gray-500'}`}>
                                    {step.status}
                                </span>
                                <h4 className="text-gray-500 text-xs mb-1">{step.phase}</h4>
                                <h3 className="text-xl text-white font-bold mb-3">{step.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        );
    };

    const DevExperience = () => {
        const codeSnippets = {
            dev: `// Deploy a smart contract in 3 lines
import { HyperDeploy } from "@hyper/sdk";

const contract = await HyperDeploy.init("Vault");
console.log("Live at:", contract.address);`,
            api: `// Lightning fast data indexing
const data = await Hyper.query({
  collection: "NFT_MINT_LOGS",
  filter: { price_gt: 1.5 }
});`,
        };

        return (
            <section className="py-32 px-6 bg-white/[0.02]">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <motion.div variants={fadeInUp} initial="hidden" whileInView="visible">
                        <h2 className="text-5xl font-bold text-white mb-6">Built for Developers,<br /> by Developers.</h2>
                        <p className="text-gray-400 text-lg mb-10">Use the tools you already love. Hyper supports Solidity, Rust, and Move natively with sub-second hot-reloads.</p>

                        <div className="flex gap-4 mb-8">
                            <button
                                onClick={() => setActiveTab('dev')}
                                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'dev' ? 'bg-white text-black' : 'text-gray-500 bg-white/5'}`}
                            >
                                SDK Integration
                            </button>
                            <button
                                onClick={() => setActiveTab('api')}
                                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'api' ? 'bg-white text-black' : 'text-gray-500 bg-white/5'}`}
                            >
                                Data API
                            </button>
                        </div>

                        <ul className="space-y-4">
                            {[
                                { icon: <FiCode />, text: "Native TypeScript Support" },
                                { icon: <FiTerminal />, text: "One-click Mainnet Deployment" },
                                { icon: <FiActivity />, text: "Real-time On-chain Debugging" }
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-300">
                                    <span className="text-blue-400">{item.icon}</span> {item.text}
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    <div className="relative">
                        <div className="absolute -inset-4 bg-blue-500/10 blur-3xl rounded-full" />
                        <div className="relative bg-black rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
                            <div className="flex items-center gap-2 px-6 py-4 border-b border-white/5 bg-white/5">
                                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                                <div className="w-3 h-3 rounded-full bg-green-500/50" />
                                <span className="ml-4 text-[10px] text-gray-500 font-mono">deploy_contract.ts</span>
                            </div>
                            <pre className="p-8 text-sm font-mono leading-relaxed overflow-x-auto">
                                <code className="text-blue-300">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={activeTab}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -20 }}
                                        >
                                            {codeSnippets[activeTab]}
                                        </motion.div>
                                    </AnimatePresence>
                                </code>
                            </pre>
                        </div>
                    </div>
                </div>
            </section>
        );
    };

    const Ecosystem = () => (
        <section className="py-32 px-6 text-center overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-gray-500 text-sm font-bold uppercase tracking-[0.3em] mb-12">Trusted Partners & Ecosystem</h2>
                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
                    <SiEthereum className="text-5xl hover:text-[#627EEA]" />
                    <SiSolana className="text-5xl hover:text-[#14F195]" />
                    <SiPolkadot className="text-5xl hover:text-[#E6007A]" />
                    <SiChainlink className="text-5xl hover:text-[#2A5ADA]" />
                    <div className="text-3xl font-bold text-white">METAMASK</div>
                    <div className="text-3xl font-bold text-white">BINANCE</div>
                </div>
            </div>
        </section>
    );

    const FAQ = () => {
        const [open, setOpen] = useState(0);
        const questions = [
            { q: "How does Hyper achieve 100k+ TPS?", a: "By utilizing a directed acyclic graph (DAG) architecture coupled with our proprietary 'Flash-Consensus' protocol." },
            { q: "Is Hyper compatible with Ethereum?", a: "Yes, we are 100% EVM compatible. You can port your Solidity contracts in seconds without changing a single line of code." },
            { q: "How can I become a validator?", a: "Validators require a minimum stake of 50,000 HYPER tokens and a high-performance node. Check our Docs for hardware specs." },
        ];

        return (
            <section className="py-32 px-6">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-4xl font-bold text-white mb-12 text-center">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        {questions.map((item, i) => (
                            <div
                                key={i}
                                className="border border-white/5 bg-white/[0.02] rounded-3xl overflow-hidden cursor-pointer"
                                onClick={() => setOpen(open === i ? -1 : i)}
                            >
                                <div className="p-6 flex justify-between items-center text-white font-medium">
                                    {item.q}
                                    {open === i ? <FiMinus /> : <FiPlus />}
                                </div>
                                <AnimatePresence>
                                    {open === i && (
                                        <motion.div
                                            initial={{ height: 0 }}
                                            animate={{ height: 'auto' }}
                                            exit={{ height: 0 }}
                                            className="px-6 pb-6 text-gray-500 text-sm leading-relaxed"
                                        >
                                            {item.a}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    };

    const Navbar = () => (
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl z-50 flex items-center justify-between px-8 py-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl">
            <div className="flex items-center gap-10">
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2.5 text-white font-bold text-2xl tracking-tighter"
                >
                    <div className="relative w-9 h-9 flex items-center justify-center">
                        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-600 rounded-lg rotate-45 blur-sm opacity-50" />
                        <div className="relative w-6 h-6 border-2 border-white rounded-md flex items-center justify-center bg-black">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
                        </div>
                    </div>
                    HYPER
                </motion.div>

                <div className="hidden md:flex items-center gap-8 text-gray-400 text-sm font-medium">
                    {['Ecosystem', 'Governance', 'Developers', 'Docs'].map((item) => (
                        <a key={item} href="#" className="hover:text-white transition-all hover:scale-105">{item}</a>
                    ))}
                </div>
            </div>

            <div className="flex items-center gap-6">
                <div className="hidden lg:flex items-center bg-white/5 border border-white/10 rounded-full px-4 py-1.5">
                    <FiSearch className="text-gray-500 mr-2" />
                    <input
                        type="text"
                        placeholder="Search Network"
                        className="bg-transparent text-xs text-white focus:outline-none w-32"
                    />
                </div>
                <button className="bg-white text-black px-6 py-2 rounded-full text-sm font-bold hover:bg-blue-400 hover:text-white transition-all shadow-lg shadow-white/5">
                    Launch App
                </button>
            </div>
        </nav>
    );

    const Hero = () => (
        <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 overflow-hidden">
            {/* Dynamic Background Blurs */}
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 blur-[120px] rounded-full" />

            <motion.div
                style={{ y: backgroundY }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
                <h1 className="text-[18vw] font-black text-white/[0.02] leading-none select-none">
                    QUANTUM
                </h1>
            </motion.div>

            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
                <motion.div
                    className="lg:col-span-7"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                >
                    <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        <span className="text-xs text-blue-200 font-medium tracking-wide uppercase">Mainnet v2.0 is Live</span>
                    </div>

                    <h2 className="text-6xl md:text-8xl font-bold text-white mb-8 leading-[1.1] tracking-tight">
                        Decentralized <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                            Future is Now.
                        </span>
                    </h2>

                    <p className="text-xl text-gray-400 max-w-xl mb-10 leading-relaxed">
                        Experience the next evolution of blockchain. Sub-second finality,
                        zero gas fees for users, and infinite horizontal scalability.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <button className="group flex items-center gap-3 bg-white text-black px-8 py-4 rounded-2xl font-bold hover:bg-blue-500 hover:text-white transition-all duration-300">
                            Get Started <FiArrowRight className="group-hover:translate-x-2 transition-transform" />
                        </button>
                        <button className="flex items-center gap-3 bg-white/5 border border-white/10 text-white px-8 py-4 rounded-2xl font-bold hover:bg-white/10 transition-all">
                            View Whitepaper
                        </button>
                    </div>
                </motion.div>

                <motion.div
                    className="lg:col-span-5 relative"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2 }}
                >
                    <div className="relative group">
                        <div className="absolute inset-0 bg-blue-500/20 blur-[100px] group-hover:bg-blue-500/30 transition-all" />
                        <img
                            src="https://i.pinimg.com/736x/1a/78/0f/1a780fb74f830581846e66e97d4b537b.jpg"
                            alt="Cyber Mesh"
                            className="relative w-full h-[70vh] rounded-[3rem] object-cover mix-blend-lighten border border-white/10 hover:scale-[1.02] transition-transform duration-700"
                        />
                        {/* Float Card */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -bottom-6 -left-6 bg-black/80 backdrop-blur-2xl border border-white/10 p-6 rounded-3xl shadow-2xl max-w-[200px]"
                        >
                            <p className="text-blue-400 text-[10px] font-bold uppercase tracking-widest mb-1">Live TPS</p>
                            <p className="text-white text-3xl font-mono">142,000</p>
                            <div className="mt-3 flex gap-1">
                                {[1, 2, 3, 4, 5].map(i => <div key={i} className="h-4 w-1 bg-blue-500/40 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />)}
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );

    const Stats = () => (
        <div className="py-20 border-y border-white/5 bg-white/[0.01]">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                {[
                    { label: 'Total Value Locked', val: '$2.4B+' },
                    { label: 'Active Wallets', val: '840K' },
                    { label: 'Avg. Gas Fee', val: '<$0.001' },
                    { label: 'Nodes Worldwide', val: '12,400' }
                ].map((stat, i) => (
                    <div key={i}>
                        <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-2">{stat.label}</p>
                        <p className="text-white text-4xl font-bold">{stat.val}</p>
                    </div>
                ))}
            </div>
        </div>
    );

    const Features = () => {
        const cards = [
            {
                title: "Vault Protocol",
                desc: "Institutional grade security with multi-party computation and biometric seedless recovery.",
                icon: <TfiWallet />,
                color: "from-blue-500/20"
            },
            {
                title: "Hyper Engine",
                desc: "A custom EVM-compatible runtime delivering 100x performance boost for heavy dApps.",
                icon: <FiZap />,
                color: "from-purple-500/20"
            },
            {
                title: "Infinite Sharding",
                desc: "The only network that scales horizontally as new nodes join, without compromising security.",
                icon: <FiLayers />,
                color: "from-pink-500/20"
            }
        ];

        return (
            <section className="py-32 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Engineered for Tomorrow</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        We've stripped away the complexity of legacy chains to build a developer-first environment.
                    </p>
                </div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                >
                    {cards.map((card, idx) => (
                        <motion.div
                            key={idx}
                            variants={fadeInUp}
                            className="relative group p-1 bg-[#0a0a0a] rounded-[2.5rem] overflow-hidden"
                        >
                            {/* Animated Border */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent group-hover:from-blue-500/40 transition-all duration-500" />

                            <div className="relative bg-[#0d0d0d] p-10 rounded-[2.4rem] h-full flex flex-col">
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.color} border border-white/10 flex items-center justify-center text-white text-2xl mb-8 group-hover:scale-110 transition-transform`}>
                                    {card.icon}
                                </div>

                                <h3 className="text-2xl text-white font-bold mb-4">{card.title}</h3>
                                <p className="text-gray-500 leading-relaxed mb-8 flex-grow">
                                    {card.desc}
                                </p>

                                <button className="flex items-center gap-2 text-white text-sm font-bold group/btn">
                                    Explore <FiArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </section>
        );
    };

    const Footer = () => (
        <footer className="py-20 px-6 border-t border-white/5 relative bg-[#050505]">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
                    <div className="col-span-2">
                        <h4 className="text-white font-black text-2xl mb-6 tracking-tighter">HYPER</h4>
                        <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
                            Building the infrastructure for the next billion users on the open web.
                            Join the decentralized revolution today.
                        </p>
                    </div>
                    {['Product', 'Company', 'Community'].map((col) => (
                        <div key={col}>
                            <h5 className="text-white font-bold text-sm mb-6">{col}</h5>
                            <ul className="space-y-4 text-gray-500 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Governance</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">
                    <p className="text-gray-600 text-xs">© 2026 Hyper Foundation. Licensed under MIT.</p>
                    <div className="flex gap-6">
                        <FiGlobe className="text-gray-600 hover:text-white cursor-pointer" />
                        <FiShield className="text-gray-600 hover:text-white cursor-pointer" />
                    </div>
                </div>
            </div>
        </footer>
    );

    return (
        <div className="min-h-screen bg-[#050505] text-white selection:bg-blue-500 selection:text-white">
            <style>
                {`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
          body { font-family: 'Plus Jakarta Sans', sans-serif; }
          .stroke-text { -webkit-text-stroke: 1px rgba(255, 255, 255, 0.05); }
          ::-webkit-scrollbar { width: 8px; }
          ::-webkit-scrollbar-track { background: #050505; }
          ::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 10px; }
          ::-webkit-scrollbar-thumb:hover { background: #222; }
        `}
            </style>

            <Navbar />
            <Hero />
            <Stats />
            <Features />
            <Ecosystem />
            <DevExperience />
            <Roadmap />
            <FAQ />
            <Footer />
        </div>
    );
};

export default LandingPage3;



