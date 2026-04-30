import { NextResponse } from "next/server";
import PocketBase from "pocketbase";
import type { PBProject, Project } from "@/app/lib/types";

const pb = new PocketBase("https://pb.rizkyfs.my.id");

/** Map PocketBase status strings → UI status labels */
function mapStatus(raw: string): Project["status"] {
    switch (raw.toLowerCase()) {
        case "ongoing":
            return "Ongoing";
        case "done":
        case "finished":
            return "Finished"
        case "live":
            return "Live";
        case "archived":
        default:
            return "Archived";
    }
}

/** Transform a raw PocketBase record into a normalised Project */
function transform(record: PBProject): Project {
    const parsedYear = record.year ? new Date(record.year).getFullYear() : null;
    return {
        id: record.id,
        year: Number.isNaN(parsedYear) ? null : parsedYear,
        title: record.name,
        description: record.description,
        tech: record.stack ?? [],
        link: record.link,
        repo: record.github,
        status: mapStatus(record.status),
    };
}

/**
 * GET /api/projects
 * Fetches all projects from PocketBase and returns a normalised array.
 */
export async function GET() {
    try {
        const records = await pb
            .collection("projects")
            .getFullList<PBProject>({ sort: "-year" });

        const data: Project[] = records.map(transform);
        return NextResponse.json({ data }, { status: 200 });
    } catch (err) {
        console.error("[/api/projects] PocketBase error:", err);
        return NextResponse.json(
            { error: "Failed to fetch projects from data source." },
            { status: 500 }
        );
    }
}
