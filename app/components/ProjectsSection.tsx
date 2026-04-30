"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import type { Project } from "@/app/lib/types";

/* ─── Tech → logo file map ──────────────────────────────────── */
// Keys are lowercase; values are filenames in /public/logo/
const TECH_LOGOS: Record<string, string> = {
    bootstrap: "bootstrap.svg",
    chroma: "chroma.svg",
    django: "django.svg",
    express: "express.svg",
    fastapi: "fastapi.svg",
    firebase: "firebase.svg",
    flutter: "flutter.svg",
    go: "go.svg",
    golang: "go.svg",
    kafka: "kafka.svg",
    langchain: "langchain.svg",
    laravel: "laravel.svg",
    mysql: "mysql.svg",
    nuxt: "nuxt.svg",
    "nuxt.js": "nuxt.svg",
    postgres: "postgre.svg",
    postgresql: "postgre.svg",
    postgre: "postgre.svg",
    python: "python.svg",
    react: "react.svg",
    "react.js": "react.svg",
    tailwind: "tailwind.svg",
    "tailwind css": "tailwind.svg",
    tailwindcss: "tailwind.svg",
    telegram: "telegram.svg",
};

/* ─── Constants ─────────────────────────────────────────────── */
const STATUS_COLORS: Record<string, string> = {
    Live: "text-emerald-400 border-emerald-400/30 bg-emerald-400/10",
    Ongoing: "text-amber-400 border-amber-400/30 bg-amber-400/10",
    Archived: "text-white/30 border-white/10 bg-white/5",
    Finished: "text-blue-400 border-blue-400/30 bg-blue-400/10"
};

/* ─── Component ─────────────────────────────────────────────── */
export default function ProjectsSection() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [selectedYear, setSelectedYear] = useState("All");
    const [index, setIndex] = useState(0);
    const [animating, setAnimating] = useState(false);
    const [direction, setDirection] = useState<"left" | "right">("right");

    /* ── Fetch from API ──────────────────────────────────────── */
    useEffect(() => {
        setLoading(true);
        fetch("/api/projects")
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json() as Promise<{ data: Project[] }>;
            })
            .then(({ data }) => {
                setProjects(data);
                setError(null);
            })
            .catch((err: unknown) => {
                setError(err instanceof Error ? err.message : "Failed to load projects.");
            })
            .finally(() => setLoading(false));
    }, []);

    /* ── Derived state ───────────────────────────────────────── */
    const hasOngoing = projects.some((p) => p.year === null);

    const allYears = [
        "All",
        ...Array.from(new Set(projects.filter((p) => p.year !== null).map((p) => String(p.year))))
            .sort((a, b) => Number(b) - Number(a)),
        ...(hasOngoing ? ["Ongoing"] : []),
    ];

    const filtered = projects.filter(
        (p) => selectedYear === "All" || 
               (selectedYear === "Ongoing" ? p.year === null : String(p.year) === selectedYear)
    );

    const safeIndex = Math.min(index, Math.max(filtered.length - 1, 0));
    const project = filtered[safeIndex] ?? filtered[0];

    /* Reset carousel when filter changes */
    useEffect(() => {
        setIndex(0);
    }, [selectedYear]);

    function navigate(dir: "left" | "right") {
        if (animating || filtered.length <= 1) return;
        setDirection(dir);
        setAnimating(true);
        setTimeout(() => {
            setIndex((prev) => {
                if (dir === "right") return (prev + 1) % filtered.length;
                return (prev - 1 + filtered.length) % filtered.length;
            });
            setAnimating(false);
        }, 220);
    }

    /* ── Loading / Error states ──────────────────────────────── */
    if (loading || error || !project) {
        return (
            <section
                id="projects"
                className="relative bg-transparent py-6 sm:py-8 px-4 sm:px-6 lg:px-8 flex flex-col items-center"
            >
                <div className="w-full max-w-6xl bg-[#0f0d0d]/95 border border-white/[0.08] backdrop-blur-sm px-6 sm:px-10 lg:px-16 py-14 sm:py-20">
                    <p className="font-mono text-xs text-white/30 tracking-widest uppercase mb-3">
                        [*] Section 05
                    </p>
                    <p className="font-mono text-sm text-white/40 mt-4">
                        {error
                            ? `! error: ${error}`
                            : loading
                                ? "$ loading projects..."
                                : "$ no projects found."}
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section
            id="projects"
            className="relative bg-transparent py-6 sm:py-8 px-4 sm:px-6 lg:px-8 flex flex-col items-center"
        >
            {/* ── Content Container ── */}
            <div className="w-full max-w-6xl bg-[#0f0d0d]/95 border border-white/[0.08] backdrop-blur-sm px-6 sm:px-10 lg:px-16 py-14 sm:py-20">
                {/* ── Header ─────────────────────────────────────────── */}
                <div className="mb-10 sm:mb-12">
                    <p className="font-mono text-xs text-white/30 tracking-widest uppercase mb-3">
                        [*] Section 05
                    </p>
                    <h2 className="font-mono text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-snug mb-3">
                        What have I built?
                    </h2>
                    <p className="font-mono text-sm text-white/50 max-w-lg leading-relaxed">
                        A curated list of projects — from side experiments to production
                        systems. Use the filter to browse by year.
                    </p>
                </div>

                {/* ── Year Filter ─────────────────────────────────────── */}
                <div className="flex flex-wrap gap-2 mb-8 sm:mb-10">
                    {allYears.map((yr) => (
                        <button
                            key={yr}
                            onClick={() => setSelectedYear(yr)}
                            className={`font-mono text-xs px-3 py-1.5 border transition-colors duration-150 ${selectedYear === yr
                                ? "border-white text-white bg-white/10"
                                : "border-white/15 text-white/40 hover:border-white/40 hover:text-white/70"
                                }`}
                        >
                            {yr}
                        </button>
                    ))}
                </div>

                {/* ── Carousel ─────────────────────────────────────────── */}
                <div className="flex flex-col gap-6">
                    {/* Card */}
                    <div
                        className={`border border-white/15 bg-white/[0.03] backdrop-blur-sm transition-all duration-200 ${animating
                            ? direction === "right"
                                ? "opacity-0 -translate-x-4"
                                : "opacity-0 translate-x-4"
                            : "opacity-100 translate-x-0"
                            }`}
                    >
                        {/* Card header */}
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-5 sm:px-7 py-4 border-b border-white/10">
                            <div className="flex items-center gap-3 flex-wrap">
                                <span className="font-mono text-white/20 text-xs select-none">
                                    [{String(safeIndex + 1).padStart(2, "0")}/{String(filtered.length).padStart(2, "0")}]
                                </span>
                                <h3 className="font-mono text-base sm:text-lg font-bold text-white">
                                    {project.title}
                                </h3>
                            </div>
                            <div className="flex items-center gap-3 flex-shrink-0">
                                <span
                                    className={`font-mono text-[10px] px-2 py-0.5 border ${STATUS_COLORS[project.status] ?? "text-white/40 border-white/10"
                                        }`}
                                >
                                    {project.status}
                                </span>
                                <span className="font-mono text-white/25 text-xs">
                                    {project.year ?? "Ongoing"}
                                </span>
                            </div>
                        </div>

                        {/* Card body */}
                        <div className="px-5 sm:px-7 py-5 sm:py-6 space-y-5">
                            {/* Description */}
                            <p className="font-mono text-sm text-white/60 leading-relaxed w-full">
                                {project.description}
                            </p>

                            {/* Tech stack */}
                            <div className="flex flex-wrap gap-2">
                                {project.tech.map((t) => {
                                    const logo = TECH_LOGOS[t.toLowerCase()];
                                    return (
                                        <span
                                            key={t}
                                            className="font-mono text-[11px] text-white/50 border border-white/10 px-2 py-0.5 bg-white/5 inline-flex items-center gap-1.5"
                                        >
                                            {logo && (
                                                <Image
                                                    src={`/logo/${logo}`}
                                                    alt={t}
                                                    width={12}
                                                    height={12}
                                                    className="opacity-60 shrink-0"
                                                />
                                            )}
                                            {t}
                                        </span>
                                    );
                                })}
                            </div>

                            {/* Links */}
                            <div className="flex gap-4 pt-1">
                                <a
                                    href={project.link || undefined}
                                    target={project.link ? "_blank" : undefined}
                                    rel={project.link ? "noopener noreferrer" : undefined}
                                    className={`font-mono text-xs border px-4 py-2 inline-flex items-center gap-1.5 transition-all duration-200 ${
                                        project.link
                                            ? "text-white border-white/80 hover:bg-white hover:text-black"
                                            : "text-white/20 border-white/10 cursor-not-allowed pointer-events-none"
                                    }`}
                                >
                                    ↗ View Project
                                </a>
                                <a
                                    href={project.repo || undefined}
                                    target={project.repo ? "_blank" : undefined}
                                    rel={project.repo ? "noopener noreferrer" : undefined}
                                    className={`group font-mono text-xs border px-4 py-2 inline-flex items-center gap-1.5 transition-all duration-200 ${
                                        project.repo
                                            ? "text-white/40 border-white/15 hover:text-white hover:border-white/50"
                                            : "text-white/20 border-white/10 cursor-not-allowed pointer-events-none"
                                    }`}
                                >
                                    <Image
                                        src="/logo/github.svg"
                                        alt="GitHub"
                                        width={13}
                                        height={13}
                                        className={`invert transition-opacity ${
                                            project.repo ? "opacity-50 group-hover:opacity-100" : "opacity-20"
                                        }`}
                                    />
                                    Source
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* ── Navigation ─────────────────────────────────────── */}
                    <div className="flex items-center justify-between">
                        {/* Dot indicators */}
                        <div className="flex items-center gap-1.5">
                            {filtered.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => {
                                        if (i === safeIndex || animating) return;
                                        setDirection(i > safeIndex ? "right" : "left");
                                        setAnimating(true);
                                        setTimeout(() => {
                                            setIndex(i);
                                            setAnimating(false);
                                        }, 220);
                                    }}
                                    className={`transition-all duration-200 rounded-none ${i === safeIndex
                                        ? "w-5 h-0.5 bg-white"
                                        : "w-2 h-0.5 bg-white/20 hover:bg-white/40"
                                        }`}
                                />
                            ))}
                        </div>

                        {/* Prev / Next arrows */}
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => navigate("left")}
                                disabled={filtered.length <= 1}
                                className="font-mono text-xs border border-white/15 text-white/40 hover:border-white/50 hover:text-white px-3 py-1.5 transition-all duration-150 disabled:opacity-20 disabled:cursor-not-allowed"
                            >
                                ← prev
                            </button>
                            <button
                                onClick={() => navigate("right")}
                                disabled={filtered.length <= 1}
                                className="font-mono text-xs border border-white/15 text-white/40 hover:border-white/50 hover:text-white px-3 py-1.5 transition-all duration-150 disabled:opacity-20 disabled:cursor-not-allowed"
                            >
                                next →
                            </button>
                        </div>
                    </div>
                </div>
            </div>{/* end content container */}
        </section>
    );
}
