import { NextResponse } from "next/server";
import PocketBase from "pocketbase";
import type { PBExperience, Experience } from "@/app/lib/types";

const pb = new PocketBase("https://pb.rizkyfs.my.id");

/** Map PocketBase type strings → UI type labels */
function mapType(raw: string): Experience["type"] {
    switch (raw.toLowerCase()) {
        case "full-time":
        case "fulltime":
            return "Full-time";
        case "contract":
            return "Contract";
        case "internship":
            return "Internship";
        case "freelance":
            return "Freelance";
        default:
            return "Contract";
    }
}

/** Format a date to "MMM yyyy" (e.g. "Jan 2024") */
function formatDate(iso: string): string {
    const d = new Date(iso);
    return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

/** Build a human-readable period string from start/end dates */
function buildPeriod(start: string, end: string): string {
    const from = formatDate(start);
    const to = end ? formatDate(end) : "Present";
    return `${from} — ${to}`;
}

/** Transform a raw PocketBase record into a normalised Experience */
function transform(record: PBExperience): Experience {
    return {
        id: record.id,
        company: record.company,
        role: record.role,
        period: buildPeriod(record.start, record.end),
        type: mapType(record.type),
        description: record.job ?? "",
    };
}

/**
 * GET /api/experiences
 * Fetches all experiences from PocketBase and returns a normalised array.
 */
export async function GET() {
    try {
        const records = await pb
            .collection("experience")
            .getFullList<PBExperience>({ sort: "-start" });

        const data: Experience[] = records.map(transform);
        return NextResponse.json({ data }, { status: 200 });
    } catch (err) {
        console.error("[/api/experiences] PocketBase error:", err);
        return NextResponse.json(
            { error: "Failed to fetch experiences from data source." },
            { status: 500 }
        );
    }
}
