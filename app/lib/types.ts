/* ─── Shared types ──────────────────────────────────────────── */

/** Raw shape returned by PocketBase */
export interface PBProject {
    id: string;
    name: string;
    description: string;
    year: string;          // ISO date string, e.g. "2024-01-01 00:00:00.000Z"
    stack: string[];       // tech stack array
    github: string;
    link: string;
    status: string;        // "ongoing" | "done" | "archived"
}

/** Normalised shape used throughout the UI */
export interface Project {
    id: string;
    year: number | null;   // null when PB year field is empty → shown as "Ongoing"
    title: string;         // from PBProject.name
    description: string;
    tech: string[];        // from PBProject.stack
    link: string;
    repo: string;          // from PBProject.github
    status: "Live" | "Ongoing" | "Archived" | "Finished";
}

/** Raw shape returned by PocketBase for experience */
export interface PBExperience {
    id: string;
    company: string;
    role: string;
    start: string;         // ISO date string
    end: string;           // ISO date string (empty = current)
    job: string;           // description text
    type: string;          // "contract" | "full-time" | "internship" | "freelance"
}

export interface Experience {
    id: string;
    company: string;
    role: string;
    period: string;        // derived from start/end
    type: "Full-time" | "Contract" | "Internship" | "Freelance";
    description: string;   // from PBExperience.job
}
