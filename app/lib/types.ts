/* ─── Shared types ──────────────────────────────────────────── */

export interface Project {
    year: number;
    title: string;
    description: string;
    tech: string[];
    link: string;
    repo: string;
    status: "Live" | "In Progress" | "Archived";
}

export interface Experience {
    company: string;
    role: string;
    period: string;
    type: "Full-time" | "Contract" | "Internship" | "Freelance";
    skills: string[];
    description: string[];
}
