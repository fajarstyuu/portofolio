"use client";

import { useState } from "react";

/* ─── Data ──────────────────────────────────────────────────── */
const BELIEFS = [
    {
        icon: "◈",
        label: "Precision over speed",
        body: "I'd rather ship something right than ship it twice. Speed matters, but correctness compounds.",
    },
    {
        icon: "◉",
        label: "Code is communication",
        body: "The primary audience of code is humans, not machines. Readability is a feature.",
    },
    {
        icon: "◎",
        label: "Systems thinking",
        body: "Every component is part of a larger system. I think in flows, not just functions.",
    },
    {
        icon: "◆",
        label: "Boring tech wins",
        body: "Proven tools over hype. Stability and maintainability outlive trend cycles.",
    },
    {
        icon: "◻",
        label: "Engineering is a human act",
        body: "The hardest part of any project isn't the code — it's understanding what someone truly needs. That gap between 'what they said' and 'what they meant' is where real engineering lives.",
    },
];

const TRAITS = [
    { key: "What I love", value: "Building things that are actually useful — tools, systems, products." },
    { key: "What I hate", value: "Over-engineering, premature optimisation, and vanity metrics." },
    { key: "How I work", value: "Async-first, documentation-heavy, test-early." },
    { key: "What excites me", value: "Hard problems, elegant solutions, and teams that care." },
];

/* ─── Component ─────────────────────────────────────────────── */
export default function PhilosophySection() {
    const [hoveredBelief, setHoveredBelief] = useState<number | null>(null);

    return (
        <section
            id="about"
            className="relative bg-transparent py-6 sm:py-8 px-4 sm:px-6 lg:px-8 flex flex-col items-center"
        >
            {/* ── Content Container ── */}
            <div className="w-full max-w-6xl bg-[#0f0d0d]/95 border border-white/[0.08] backdrop-blur-sm px-6 sm:px-10 lg:px-16 py-14 sm:py-20">

                {/* ── Header ─────────────────────────────────────────── */}
                <div className="mb-12 sm:mb-16">
                    <p className="font-mono text-xs text-white/30 tracking-widest uppercase mb-3">
                        [*] Section 03
                    </p>
                    <h2 className="font-mono text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-snug mb-3">
                        How I think about engineering.
                    </h2>
                    <p className="font-mono text-sm text-white/50 max-w-lg leading-relaxed">
                        Not a manifesto — just the patterns I keep returning to after years of building.
                    </p>
                </div>

                <p className="font-mono text-[10px] text-white/25 tracking-widest uppercase mb-2 select-none">
                    core beliefs
                </p>
                {/* ── Two-column layout ─────────────────────────────── */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

                    {/* Left — Beliefs */}
                    <div className="flex flex-col gap-3">
                        {BELIEFS.map((b, i) => (
                            <button
                                key={i}
                                onMouseEnter={() => setHoveredBelief(i)}
                                onMouseLeave={() => setHoveredBelief(null)}
                                className={`group text-left border px-5 py-4 transition-all duration-200 ${hoveredBelief === i
                                    ? "border-white/30 bg-white/[0.07]"
                                    : "border-white/10 bg-white/[0.02] hover:border-white/20"
                                    }`}
                            >
                                <div className="flex items-start gap-3">
                                    <span className={`font-mono text-base flex-shrink-0 transition-colors duration-200 ${hoveredBelief === i ? "text-white" : "text-white/30"
                                        }`}>
                                        {b.icon}
                                    </span>
                                    <div>
                                        <p className={`font-mono text-sm font-semibold mb-1 transition-colors duration-200 ${hoveredBelief === i ? "text-white" : "text-white/70"
                                            }`}>
                                            {b.label}
                                        </p>
                                        <p className={`font-mono text-xs leading-relaxed transition-all duration-200 ${hoveredBelief === i ? "text-white/60 max-h-20" : "text-white/30 max-h-0 overflow-hidden"
                                            }`}>
                                            {b.body}
                                        </p>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Right — Traits + Bio */}
                    <div className="flex flex-col gap-6">

                        {/* Short bio terminal block */}
                        <div className="border border-white/10 bg-white/[0.02] px-5 py-5">
                            <p className="font-mono text-[10px] text-white/25 tracking-widest uppercase mb-4 select-none">
                                whoami
                            </p>
                            <p className="font-mono text-sm text-white/60 leading-relaxed">
                                I&apos;m{" "}
                                <span className="text-white font-semibold">Rizky Fajar Satriya</span>
                                , a software engineer based in Indonesia. I like working at the intersection of
                                product and engineering — turning fuzzy requirements into precise, running systems.
                            </p>
                            <p className="font-mono text-sm text-white/60 leading-relaxed mt-3">
                                Currently focused on backend systems, developer tooling, and making teams
                                ship faster without sacrificing quality.
                            </p>
                        </div>

                        {/* Trait rows */}
                        <div className="border border-white/10 bg-white/[0.02]">
                            <p className="font-mono text-[10px] text-white/25 tracking-widest uppercase px-5 pt-4 mb-1 select-none">
                                quick profile
                            </p>
                            <div className="divide-y divide-white/[0.06]">
                                {TRAITS.map((t) => (
                                    <div key={t.key} className="flex flex-col sm:flex-row gap-1 sm:gap-4 px-5 py-3">
                                        <span className="font-mono text-[11px] text-white/30 flex-shrink-0 sm:w-32 uppercase tracking-wider">
                                            {t.key}
                                        </span>
                                        <span className="font-mono text-xs text-white/65 leading-relaxed">
                                            {t.value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>

                {/* ── Human-centered manifesto ──────────────────────── */}
                <div className="mt-12 sm:mt-16 border-t border-white/[0.06] pt-10">
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 lg:gap-16 items-start">

                        {/* Label */}
                        <div>
                            <p className="font-mono text-[10px] text-white/25 tracking-widest uppercase mb-3 select-none">
                                what I actually believe
                            </p>
                            <p className="font-mono text-xs text-white/30 leading-relaxed">
                                On engineering, humans, and what no tool can replace.
                            </p>
                        </div>

                        {/* Text */}
                        <div className="space-y-4">
                            <p className="font-mono text-sm text-white/70 leading-relaxed">
                                Engineering isn&apos;t really about building things.
                                It&apos;s about solving problems — and problems don&apos;t live in codebases.
                                They live in people: in the friction someone feels at 11pm trying to finish their work,
                                in the confusion of a team that can&apos;t agree on what &ldquo;done&rdquo; means,
                                in the gap between what was requested and what was actually needed.
                            </p>
                            <p className="font-mono text-sm text-white/50 leading-relaxed">
                                Tools can write code. They can generate, summarise, autocomplete.
                                But they can&apos;t sit across from someone, read between the lines,
                                notice that the real blocker is organisational, not technical —
                                and decide to solve that first.
                                That part is irreducibly human.
                            </p>
                            <p className="font-mono text-sm text-white/70 leading-relaxed">
                                The engineers I admire most aren&apos;t the ones who ship the most features.
                                They&apos;re the ones who ask the right question at the right moment
                                and make the person across the table feel genuinely understood.
                                That&apos;s the craft I&apos;m trying to develop.
                            </p>
                            <div className="pt-2 border-l-2 border-white/15 pl-4">
                                <p className="font-mono text-xs text-white/30 italic leading-relaxed">
                                    &ldquo;Any sufficiently capable AI can write the function.
                                    Only a human can know which function was worth writing.&rdquo;
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

            </div>{/* end content container */}
        </section>
    );
}
