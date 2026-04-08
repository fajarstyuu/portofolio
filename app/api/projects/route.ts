import { NextResponse } from "next/server";
import { PROJECTS } from "@/app/lib/data/projects";

/**
 * GET /api/projects
 * Returns the full list of projects.
 * Optional query param: ?year=2024 to filter by year.
 */
export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const year = searchParams.get("year");

    const data = year
        ? PROJECTS.filter((p) => String(p.year) === year)
        : PROJECTS;

    return NextResponse.json({ data }, { status: 200 });
}
