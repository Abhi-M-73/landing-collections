import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const sections = [
    {
        label: "Part 01",
        title: "Discover the Vision",
        text: "We craft experiences that transcend the ordinary — where design meets purpose and every pixel tells a story worth remembering.",
        accent: "#00f5d4",
        deg: "0deg",
    },
    {
        label: "Part 02",
        title: "Build the Future",
        text: "Our process is rooted in precision and curiosity. We iterate fast, think deep, and ship products that leave a lasting impression.",
        accent: "#f72585",
        deg: "120deg",
    },
    {
        label: "Part 03",
        title: "Scale with Intent",
        text: "Growth without soul is just noise. We help ambitious teams scale thoughtfully, keeping humanity at the core of every decision.",
        accent: "#ffd60a",
        deg: "240deg",
    },
];

/* ─── Spoke tick marks on the wheel ─── */
const Ticks = () =>
    Array.from({ length: 36 }).map((_, i) => (
        <div
            key={i}
            className="absolute inset-0 flex justify-center"
            style={{ transform: `rotate(${i * 10}deg)` }}
        >
            <div
                style={{
                    width: i % 3 === 0 ? '2px' : '1px',
                    height: i % 3 === 0 ? '14px' : '8px',
                    background: i % 3 === 0 ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.15)',
                    marginTop: '4px',
                    borderRadius: '2px',
                }}
            />
        </div>
    ));

/* ─── Single wheel label ─── */
const WheelLabel = ({ label, angleDeg }) => (
    <div
        className="absolute inset-0 flex justify-center pointer-events-none"
        style={{ transform: `rotate(${angleDeg}deg)` }}
    >
        <span
            className="text-[11px] font-black tracking-[0.25em] uppercase mt-6"
            style={{
                color: 'rgba(255,255,255,0.85)',
                letterSpacing: '0.3em',
            }}
        >
            {label}
        </span>
    </div>
);

/* ─── Content block that fades in/out ─── */
const ContentBlock = ({ data, index, scrollYProgress }) => {
    const start = index * 0.33;
    const peak = start + 0.12;
    const end = start + 0.33;

    const rawOpacity = useTransform(
        scrollYProgress,
        [start, peak, end - 0.05, end],
        [0, 1, 1, 0]
    );
    const opacity = useSpring(rawOpacity, { stiffness: 80, damping: 20 });

    const y = useTransform(scrollYProgress, [start, peak, end], [40, 0, -40]);
    const smoothY = useSpring(y, { stiffness: 80, damping: 20 });

    return (
        <motion.div
            style={{ opacity, y: smoothY }}
            className="absolute left-0 top-0 w-full"
        >
            {/* Accent line */}
            <motion.div
                initial={{ scaleX: 0 }}
                style={{
                    background: data.accent,
                    height: '3px',
                    width: '60px',
                    marginBottom: '24px',
                    transformOrigin: 'left',
                    borderRadius: '2px',
                }}
            />

            <p
                className="text-xs font-black tracking-[0.3em] uppercase mb-3"
                style={{ color: data.accent }}
            >
                {data.label}
            </p>

            <h2
                className="font-black mb-5 leading-none"
                style={{
                    fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                    fontFamily: '"Playfair Display", Georgia, serif',
                    background: `linear-gradient(135deg, #fff 60%, ${data.accent})`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                }}
            >
                {data.title}
            </h2>

            <p
                className="leading-relaxed mb-8 max-w-sm"
                style={{
                    color: 'rgba(255,255,255,0.55)',
                    fontSize: '1rem',
                    fontFamily: '"DM Sans", sans-serif',
                }}
            >
                {data.text}
            </p>

            <button
                className="group relative overflow-hidden px-7 py-3 text-xs font-black tracking-[0.2em] uppercase transition-all duration-300"
                style={{
                    border: `1.5px solid ${data.accent}`,
                    color: data.accent,
                    borderRadius: '2px',
                }}
            >
                <span
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: data.accent }}
                />
                <span className="relative group-hover:text-slate-900 transition-colors duration-300">
                    Explore More →
                </span>
            </button>
        </motion.div>
    );
};

/* ─── Floating particles ─── */
const Particle = ({ x, y, size, delay, color }) => (
    <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{ left: x, top: y, width: size, height: size, background: color }}
        animate={{ y: [0, -30, 0], opacity: [0.15, 0.5, 0.15] }}
        transition={{ duration: 4 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    />
);

/* ─── Main Component ─── */
const LandingPage6 = () => {
    const containerRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    /* Wheel rotation: smooth spring */
    const rawRotate = useTransform(scrollYProgress, [0, 1], [0, -240]);
    const rotate = useSpring(rawRotate, { stiffness: 60, damping: 18 });

    /* Wheel scale: subtle breathe */
    const rawScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.04, 1]);
    const scale = useSpring(rawScale, { stiffness: 60, damping: 18 });

    /* Active section index for accent ring color */
    const accentIndex = useTransform(scrollYProgress, [0, 0.33, 0.66, 1], [0, 0, 1, 2]);

    const particles = [
        { x: '60%', y: '15%', size: 6, delay: 0, color: '#00f5d420' },
        { x: '75%', y: '40%', size: 4, delay: 1.2, color: '#f7258520' },
        { x: '80%', y: '70%', size: 8, delay: 0.6, color: '#ffd60a20' },
        { x: '55%', y: '80%', size: 5, delay: 2, color: '#00f5d420' },
        { x: '85%', y: '25%', size: 3, delay: 0.3, color: '#f7258520' },
    ];

    return (
        <>
            {/* Google Fonts */}
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;700&display=swap');

        body { margin: 0; }

        .progress-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: rgba(255,255,255,0.25);
          transition: background 0.4s, transform 0.4s;
        }
        .progress-dot.active {
          background: #00f5d4;
          transform: scale(1.6);
        }

        @keyframes spin-slow {
          to { transform: rotate(360deg); }
        }
        .spin-slow { animation: spin-slow 20s linear infinite; }
      `}</style>

            <div
                ref={containerRef}
                style={{
                    height: '300vh',
                    background: '#060b14',
                    fontFamily: '"DM Sans", sans-serif',
                }}
            >
                {/* Sticky scene */}
                <div
                    className="sticky top-0 h-screen overflow-hidden flex items-center"
                    style={{ userSelect: 'none' }}
                >
                    {/* Noise grain overlay */}
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E")`,
                            opacity: 0.4,
                        }}
                    />

                    {/* Background glow blobs */}
                    <div
                        className="absolute pointer-events-none"
                        style={{
                            width: 700, height: 700,
                            borderRadius: '50%',
                            background: 'radial-gradient(circle, rgba(0,245,212,0.06) 0%, transparent 70%)',
                            top: '50%', left: '10%',
                            transform: 'translate(-50%, -50%)',
                        }}
                    />
                    <div
                        className="absolute pointer-events-none"
                        style={{
                            width: 500, height: 500,
                            borderRadius: '50%',
                            background: 'radial-gradient(circle, rgba(247,37,133,0.05) 0%, transparent 70%)',
                            top: '30%', right: '5%',
                            transform: 'translateY(-50%)',
                        }}
                    />

                    {/* Floating particles */}
                    {particles.map((p, i) => (
                        <Particle key={i} {...p} />
                    ))}

                    {/* ── THE WHEEL ── */}
                    <motion.div
                        style={{
                            rotate,
                            scale,
                            position: 'absolute',
                            left: '-260px',
                            top: '50%',
                            translateY: '-50%',
                            width: '680px',
                            height: '680px',
                        }}
                    >
                        {/* Outer ring */}
                        <div
                            style={{
                                position: 'absolute', inset: 0, borderRadius: '50%',
                                border: '1px solid rgba(255,255,255,0.1)',
                            }}
                        />

                        {/* Tick marks */}
                        <div style={{ position: 'absolute', inset: 0 }}>
                            <Ticks />
                        </div>

                        {/* Section labels on wheel */}
                        {sections.map((s, i) => (
                            <WheelLabel key={i} label={s.label} angleDeg={i * 120} />
                        ))}

                        {/* Mid ring */}
                        <div
                            style={{
                                position: 'absolute', inset: '60px', borderRadius: '50%',
                                border: '1px solid rgba(255,255,255,0.07)',
                            }}
                        />

                        {/* Spoke lines */}
                        {[0, 120, 240].map((deg) => (
                            <div
                                key={deg}
                                style={{
                                    position: 'absolute', inset: 0,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    transform: `rotate(${deg}deg)`,
                                }}
                            >
                                <div
                                    style={{
                                        position: 'absolute',
                                        width: '1px',
                                        height: '100%',
                                        background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.12) 50%, transparent)',
                                    }}
                                />
                            </div>
                        ))}

                        {/* Inner hub */}
                        <div
                            style={{
                                position: 'absolute',
                                inset: '200px',
                                borderRadius: '50%',
                                background: 'radial-gradient(circle, #0d1f35 0%, #060b14 100%)',
                                boxShadow: '0 0 60px rgba(0,245,212,0.08), inset 0 0 40px rgba(0,0,0,0.6)',
                                border: '1px solid rgba(0,245,212,0.15)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        />

                        {/* Animated accent ring */}
                        <div
                            className="spin-slow"
                            style={{
                                position: 'absolute',
                                inset: '185px',
                                borderRadius: '50%',
                                border: '1px dashed rgba(0,245,212,0.2)',
                            }}
                        />
                    </motion.div>

                    {/* Center dot (static, not rotating) */}
                    <div
                        style={{
                            position: 'absolute',
                            left: '76px',
                            top: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            background: '#00f5d4',
                            boxShadow: '0 0 20px #00f5d4, 0 0 40px rgba(0,245,212,0.4)',
                            zIndex: 10,
                        }}
                    />

                    {/* ── CONTENT AREA ── */}
                    <div
                        style={{
                            marginLeft: 'clamp(300px, 38vw, 500px)',
                            position: 'relative',
                            height: '220px',
                            width: 'min(480px, 45vw)',
                        }}
                    >
                        {sections.map((section, i) => (
                            <ContentBlock
                                key={i}
                                data={section}
                                index={i}
                                scrollYProgress={scrollYProgress}
                            />
                        ))}
                    </div>

                    {/* ── SCROLL INDICATOR ── */}
                    <div
                        style={{
                            position: 'absolute',
                            bottom: '32px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '8px',
                            opacity: 0.6,
                        }}
                    >
                        <motion.div
                            animate={{ y: [0, 6, 0] }}
                            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                            style={{
                                width: '20px', height: '32px',
                                border: '1.5px solid rgba(255,255,255,0.3)',
                                borderRadius: '10px',
                                display: 'flex',
                                justifyContent: 'center',
                                paddingTop: '6px',
                            }}
                        >
                            <div
                                style={{
                                    width: '4px', height: '8px',
                                    background: 'rgba(255,255,255,0.6)',
                                    borderRadius: '2px',
                                }}
                            />
                        </motion.div>
                        <span
                            style={{
                                fontSize: '9px',
                                letterSpacing: '0.25em',
                                textTransform: 'uppercase',
                                color: 'rgba(255,255,255,0.4)',
                            }}
                        >
                            Scroll
                        </span>
                    </div>

                    {/* ── SECTION COUNTER ── */}
                    <div
                        style={{
                            position: 'absolute',
                            right: '32px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '10px',
                            alignItems: 'center',
                        }}
                    >
                        {sections.map((s, i) => {
                            const segStart = i * 0.33;
                            const segEnd = (i + 1) * 0.33;
                            const isActive = useTransform(
                                scrollYProgress,
                                [segStart, segStart + 0.05, segEnd - 0.05, segEnd],
                                [0, 1, 1, 0]
                            );
                            return (
                                <motion.div
                                    key={i}
                                    style={{
                                        width: '6px',
                                        height: '6px',
                                        borderRadius: '50%',
                                        background: useTransform(isActive, [0, 1], ['rgba(255,255,255,0.2)', s.accent]),
                                        scale: useSpring(
                                            useTransform(isActive, [0, 1], [1, 1.8]),
                                            { stiffness: 200, damping: 20 }
                                        ),
                                    }}
                                />
                            );
                        })}
                    </div>
                </div>
            </div>
        </>
    );
};

export default LandingPage6;