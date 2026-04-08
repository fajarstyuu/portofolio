"use client";

import { useState, useEffect, useCallback } from "react";

const TABS = ["about", "skills", "contact", "github"] as const;
type Tab = (typeof TABS)[number];

const TAB_CONTENT: Record<Tab, string> = {
    about:
        "rizky fajar satriya --role='Software Engineer' --passion='Building things that matter'",
    skills:
        "stack: TypeScript · React · Next.js · Node.js · Python · PostgreSQL · Docker",
    contact:
        "email: rizkyfsatriya@gmail.com | open for opportunities & collaborations",
    github: "github: github.com/rizkyfsatriya | building in public",
};

const BADGE_TEXT = "Available for Work";
const HEADLINE = "The personal portfolio of Rizky Fajar Satriya.";
const SUBTEXT =
    "Software engineer focused on building precise, scalable, and elegant solutions. Crafting experiences that solve real problems.";

function useTypingEffect(text: string, speed = 35) {
    const [displayed, setDisplayed] = useState("");
    const [done, setDone] = useState(false);

    useEffect(() => {
        setDisplayed("");
        setDone(false);
        let i = 0;
        const interval = setInterval(() => {
            if (i < text.length) {
                setDisplayed(text.slice(0, i + 1));
                i++;
            } else {
                setDone(true);
                clearInterval(interval);
            }
        }, speed);
        return () => clearInterval(interval);
    }, [text, speed]);

    return { displayed, done };
}

function TypingText({
    text,
    speed,
    className,
}: {
    text: string;
    speed?: number;
    className?: string;
}) {
    const { displayed, done } = useTypingEffect(text, speed);
    return (
        <span className={className}>
            {displayed}
            {!done && (
                <span className="inline-block align-middle w-0.5 h-[1em] ml-px bg-white animate-blink" />
            )}
        </span>
    );
}

export default function HeroSection() {
    const [activeTab, setActiveTab] = useState<Tab>("about");
    const [copied, setCopied] = useState(false);

    const handleCopy = useCallback(() => {
        navigator.clipboard
            .writeText("rizkyfsatriya@gmail.com")
            .then(() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            })
            .catch(() => { });
    }, []);

    return (
        <section className="relative min-h-screen bg-transparent flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-6 sm:py-8">

            {/* ── Content Container ── */}
            <div className="relative w-full max-w-6xl bg-[#0f0d0d]/95 border border-white/[0.08] flex flex-col min-h-[calc(100vh-3rem)] sm:min-h-[calc(100vh-4rem)] overflow-hidden backdrop-blur-sm">

                {/* ── Navbar ───────────────────────────────────────────── */}
                <nav className="flex items-center justify-between px-6 sm:px-10 lg:px-16 py-5 border-b border-white/10">
                    {/* Logo */}
                    <span className="font-mono text-sm sm:text-base font-bold tracking-widest text-white">
                        rizky<span className="text-white/40">fajar</span>
                    </span>

                    {/* Nav links */}
                    <ul className="hidden sm:flex items-center gap-6 text-sm text-white/50 font-mono">
                        {["About", "Experience", "Projects", "Contact"].map((item) => (
                            <li key={item}>
                                <a
                                    href={`#${item.toLowerCase()}`}
                                    className="hover:text-white transition-colors duration-200"
                                >
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* CTA */}
                    <a
                        href="mailto:rizkyfsatriya@gmail.com"
                        className="inline-flex items-center gap-2 border border-white/90 px-4 py-1.5 text-xs sm:text-sm font-medium text-white font-mono hover:bg-white hover:text-black transition-all duration-200"
                    >
                        ↗ Hire Me
                    </a>
                </nav>

                {/* ── Hero Content ─────────────────────────────────────── */}
                <div className="flex flex-1 flex-col justify-center px-6 sm:px-10 lg:px-16 py-16 sm:py-20">
                    {/* Badge */}
                    <div className="mb-6 sm:mb-8">
                        <span className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-3 py-1 text-xs text-white/70 tracking-wider uppercase font-mono">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                            </span>
                            {BADGE_TEXT}
                        </span>
                    </div>

                    {/* Headline */}
                    <h1 className="font-mono text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] xl:text-6xl font-bold leading-[1.1] tracking-tight text-white mb-5 sm:mb-6 max-w-4xl">
                        <TypingText text={HEADLINE} speed={30} />
                    </h1>

                    {/* Subtext */}
                    <p className="font-mono text-sm sm:text-base lg:text-lg text-white/50 max-w-xl leading-relaxed mb-8 sm:mb-10">
                        {SUBTEXT}
                    </p>

                    {/* ── Terminal Tab Card ─────────────────────────────── */}
                    <div className="w-full max-w-2xl border border-white/15 bg-white/[0.03] backdrop-blur-sm overflow-hidden">
                        {/* Tab bar */}
                        <div className="flex items-center border-b border-white/10 overflow-x-auto scrollbar-none">
                            {TABS.map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`relative flex-shrink-0 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-mono transition-colors duration-150 ${activeTab === tab
                                        ? "text-white"
                                        : "text-white/30 hover:text-white/60"
                                        }`}
                                >
                                    {tab}
                                    {activeTab === tab && (
                                        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white" />
                                    )}
                                </button>
                            ))}
                        </div>

                        {/* Tab content */}
                        <div className="px-4 sm:px-5 py-4 sm:py-5 flex items-start gap-3 min-h-[60px]">
                            <span className="font-mono text-white/30 text-xs sm:text-sm mt-0.5 flex-shrink-0 select-none">
                                $
                            </span>
                            <p className="font-mono text-white/80 text-xs sm:text-sm leading-relaxed break-all">
                                <TypingText key={activeTab} text={TAB_CONTENT[activeTab]} speed={18} />
                            </p>
                            {activeTab === "contact" && (
                                <button
                                    onClick={handleCopy}
                                    className="ml-auto flex-shrink-0 text-white/30 hover:text-white/70 transition-colors"
                                    title="Copy email"
                                >
                                    {copied ? (
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    ) : (
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                        </svg>
                                    )}
                                </button>
                            )}
                        </div>
                    </div>
                </div>

            </div>{/* end content container */}
        </section>
    );
}
