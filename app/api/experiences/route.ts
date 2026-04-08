import { NextResponse } from "next/server";
import { EXPERIENCES } from "@/app/lib/data/experiences";

/**
 * GET /api/experiences
 * Returns the full list of work experiences.
 */
export async function GET() {
    return NextResponse.json({ data: EXPERIENCES }, { status: 200 });
}
