"use client";

import { useState, useEffect } from "react";
import type { Experience } from "@/app/lib/types";

/* ─── Constants ─────────────────────────────────────────────── */
const TYPE_COLORS: Record<Experience["type"], string> = {
    "Full-time": "text-emerald-400 border-emerald-400/30 bg-emerald-400/10",
    Contract: "text-sky-400 border-sky-400/30 bg-sky-400/10",
    Internship: "text-amber-400 border-amber-400/30 bg-amber-400/10",
    Freelance: "text-violet-400 border-violet-400/30 bg-violet-400/10",
};

/* ─── Component ─────────────────────────────────────────────── */
export default function ExperienceSection() {
    const [experiences, setExperiences] = useState<Experience[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [index, setIndex] = useState(0);
    const [animating, setAnimating] = useState(false);
    const [direction, setDirection] = useState<"left" | "right">("right");

    /* ── Fetch from API ──────────────────────────────────────── */
    useEffect(() => {
        setLoading(true);
        fetch("/api/experiences")
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json() as Promise<{ data: Experience[] }>;
            })
            .then(({ data }) => {
                setExperiences(data);
                setError(null);
            })
            .catch((err: unknown) => {
                setError(err instanceof Error ? err.message : "Failed to load experiences.");
            })
            .finally(() => setLoading(false));
    }, []);

    const exp = experiences[index];

    function navigate(dir: "left" | "right") {
        if (animating || experiences.length <= 1) return;
        setDirection(dir);
        setAnimating(true);
        setTimeout(() => {
            setIndex((prev) => {
                if (dir === "right") return (prev + 1) % experiences.length;
                return (prev - 1 + experiences.length) % experiences.length;
            });
            setAnimating(false);
        }, 220);
    }

    function goTo(i: number) {
        if (i === index || animating) return;
        setDirection(i > index ? "right" : "left");
        setAnimating(true);
        setTimeout(() => {
            setIndex(i);
            setAnimating(false);
        }, 220);
    }

    /* ── Loading / Error states ──────────────────────────────── */
    if (loading || error || !exp) {
        return (
            <section
                id="experience"
                className="relative bg-transparent py-6 sm:py-8 px-4 sm:px-6 lg:px-8 flex flex-col items-center"
            >
                <div className="w-full max-w-6xl bg-[#0f0d0d]/95 border border-white/[0.08] backdrop-blur-sm px-6 sm:px-10 lg:px-16 py-14 sm:py-20">
                    <p className="font-mono text-xs text-white/30 tracking-widest uppercase mb-3">
                        [*] Section 04
                    </p>
                    <p className="font-mono text-sm text-white/40 mt-4">
                        {error
                            ? `! error: ${error}`
                            : loading
                            ? "$ loading experiences..."
                            : "$ no experiences found."}
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section
            id="experience"
            className="relative bg-transparent py-6 sm:py-8 px-4 sm:px-6 lg:px-8 flex flex-col items-center"
        >
            {/* ── Content Container ── */}
            <div className="w-full max-w-6xl bg-[#0f0d0d]/95 border border-white/[0.08] backdrop-blur-sm px-6 sm:px-10 lg:px-16 py-14 sm:py-20">

                {/* ── Header ─────────────────────────────────────────── */}
                <div className="mb-10 sm:mb-12">
                    <p className="font-mono text-xs text-white/30 tracking-widest uppercase mb-3">
                        [*] Section 04
                    </p>
                    <h2 className="font-mono text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-snug mb-3">
                        Where I&apos;ve worked.
                    </h2>
                    <p className="font-mono text-sm text-white/50 max-w-lg leading-relaxed">
                        A timeline of roles, companies, and what I shipped along the way.
                    </p>
                </div>

                {/* ── Timeline dots (desktop) ────────────────────────── */}
                <div className="hidden sm:flex items-center gap-0 mb-8">
                    {experiences.map((e, i) => (
                        <button
                            key={i}
                            onClick={() => goTo(i)}
                            className="group flex items-center"
                        >
                            {/* Dot */}
                            <span className={`relative flex h-2.5 w-2.5 flex-shrink-0 transition-all duration-200 ${
                                i === index ? "scale-125" : "opacity-40 hover:opacity-70"
                            }`}>
                                <span className={`absolute inset-0 rounded-full border ${
                                    i === index ? "border-white bg-white" : "border-white/40"
                                }`} />
                            </span>
                            {/* Connector line */}
                            {i < experiences.length - 1 && (
                                <span className={`h-px flex-1 w-16 sm:w-24 lg:w-32 transition-colors duration-200 ${
                                    i < index ? "bg-white/40" : "bg-white/10"
                                }`} />
                            )}
                        </button>
                    ))}
                </div>

                {/* ── Carousel Card ─────────────────────────────────────── */}
                <div
                    className={`border border-white/15 bg-white/[0.03] transition-all duration-200 ${
                        animating
                            ? direction === "right"
                                ? "opacity-0 -translate-x-4"
                                : "opacity-0 translate-x-4"
                            : "opacity-100 translate-x-0"
                    }`}
                >
                    {/* Card header */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 px-5 sm:px-7 py-5 border-b border-white/10">
                        <div>
                            {/* Counter */}
                            <span className="font-mono text-white/20 text-[10px] select-none block mb-1">
                                [{String(index + 1).padStart(2, "0")}/{String(experiences.length).padStart(2, "0")}]
                            </span>
                            {/* Company */}
                            <h3 className="font-mono text-lg sm:text-xl font-bold text-white leading-tight">
                                {exp.company}
                            </h3>
                            {/* Role */}
                            <p className="font-mono text-sm text-white/50 mt-0.5">
                                {exp.role}
                            </p>
                        </div>
                        <div className="flex flex-row sm:flex-col items-start sm:items-end gap-2 flex-shrink-0">
                            {/* Type badge */}
                            <span className={`font-mono text-[10px] px-2 py-0.5 border ${TYPE_COLORS[exp.type]}`}>
                                {exp.type}
                            </span>
                            {/* Period */}
                            <span className="font-mono text-xs text-white/30">
                                {exp.period}
                            </span>
                        </div>
                    </div>

                    {/* Card body */}
                    <div className="px-5 sm:px-7 py-5 sm:py-6 space-y-6">

                        {/* Skills */}
                        <div>
                            <p className="font-mono text-[10px] text-white/25 tracking-widest uppercase mb-2 select-none">
                                skills gained
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                                {exp.skills.map((s) => (
                                    <span
                                        key={s}
                                        className="font-mono text-[11px] text-white/55 border border-white/10 px-2 py-0.5 bg-white/5"
                                    >
                                        {s}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Description — scrollable when overflows */}
                        <div>
                            <p className="font-mono text-[10px] text-white/25 tracking-widest uppercase mb-3 select-none">
                                what I did
                            </p>
                            <ul className="space-y-2.5 max-h-52 overflow-y-auto pr-2 scrollbar-thin-custom">
                                {exp.description.map((line, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <span className="font-mono text-white/20 text-xs flex-shrink-0 mt-0.5 select-none">
                                            {String(i + 1).padStart(2, "0")}.
                                        </span>
                                        <p className="font-mono text-sm text-white/60 leading-relaxed">
                                            {line}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        </div>

                    </div>
                </div>

                {/* ── Navigation ────────────────────────────────────────── */}
                <div className="flex items-center justify-between mt-5">
                    {/* Dot indicators */}
                    <div className="flex items-center gap-1.5">
                        {experiences.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => goTo(i)}
                                className={`transition-all duration-200 rounded-none ${
                                    i === index
                                        ? "w-5 h-0.5 bg-white"
                                        : "w-2 h-0.5 bg-white/20 hover:bg-white/40"
                                }`}
                            />
                        ))}
                    </div>

                    {/* Prev / Next */}
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => navigate("left")}
                            disabled={experiences.length <= 1}
                            className="font-mono text-xs border border-white/15 text-white/40 hover:border-white/50 hover:text-white px-3 py-1.5 transition-all duration-150 disabled:opacity-20 disabled:cursor-not-allowed"
                        >
                            ← prev
                        </button>
                        <button
                            onClick={() => navigate("right")}
                            disabled={experiences.length <= 1}
                            className="font-mono text-xs border border-white/15 text-white/40 hover:border-white/50 hover:text-white px-3 py-1.5 transition-all duration-150 disabled:opacity-20 disabled:cursor-not-allowed"
                        >
                            next →
                        </button>
                    </div>
                </div>

            </div>{/* end content container */}
        </section>
    );
}
