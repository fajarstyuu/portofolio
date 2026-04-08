import type { Experience } from "@/app/lib/types";

/* ─── Experiences data source ───────────────────────────────── */
export const EXPERIENCES: Experience[] = [
    {
        company: "PT Teknologi Maju Indonesia",
        role: "Senior Software Engineer",
        period: "Jan 2024 – Present",
        type: "Full-time",
        skills: ["TypeScript", "Next.js", "PostgreSQL", "Redis", "Docker", "AWS"],
        description: [
            "Led the re-architecture of the core payment processing module, reducing transaction failure rate by 40% and improving throughput to 2k req/s.",
            "Designed and implemented a microservices migration roadmap for a monolithic API serving 500k+ daily active users, with zero-downtime deploys.",
            "Mentored 3 junior engineers through pair programming, code reviews, and weekly 1:1s — all 3 promoted within 12 months.",
            "Collaborated with product and design to spec and deliver a self-serve developer portal, cutting support tickets by 60%.",
            "Introduced observability standards (structured logging, distributed tracing with OpenTelemetry) across 12 services.",
        ],
    },
    {
        company: "Startup Akselerasi (YC W22)",
        role: "Backend Engineer",
        period: "Mar 2022 – Dec 2023",
        type: "Full-time",
        skills: ["Node.js", "Python", "FastAPI", "MongoDB", "Kafka", "GCP"],
        description: [
            "Built the real-time analytics pipeline ingesting 10M+ events/day using Kafka and BigQuery — replaced a legacy batch job that ran 8 hours nightly.",
            "Developed a rule-based fraud detection system that flagged suspicious transactions in <100ms with 97% precision.",
            "Owned the internal admin API end-to-end, from schema design to deployment, used daily by the operations team.",
            "Reduced average API latency from 850ms to 120ms for the critical checkout flow through caching and query optimisation.",
            "Contributed to the hiring process by reviewing take-home assignments and running technical interviews for 20+ candidates.",
        ],
    },
    {
        company: "Freelance / Independent",
        role: "Full-Stack Developer",
        period: "Jun 2021 – Feb 2022",
        type: "Freelance",
        skills: ["React", "Next.js", "Firebase", "Stripe", "Tailwind CSS", "Vercel"],
        description: [
            "Delivered 6 client projects — e-commerce stores, booking systems, and landing pages — with an average 4.9/5 client satisfaction score.",
            "Built a custom headless CMS integration for a media company, replacing a costly third-party subscription.",
            "Implemented Stripe-based subscription billing for a SaaS client, including webhook handling and proration logic.",
            "Managed client communication, scope negotiation, timelines, and post-launch support independently.",
        ],
    },
    {
        company: "PT Digital Solusi Nusantara",
        role: "Software Engineer Intern",
        period: "Jan 2021 – May 2021",
        type: "Internship",
        skills: ["Vue.js", "Laravel", "MySQL", "REST API", "Git"],
        description: [
            "Developed internal HR module features (leave management, attendance reports) used by 200+ employees.",
            "Fixed 30+ bugs in the legacy codebase and added unit tests, raising code coverage from 12% to 58%.",
            "Participated in daily standups, sprint planning, and retrospectives — first exposure to Agile/Scrum in a real production environment.",
            "Documented 15 undocumented API endpoints, making onboarding significantly faster for future interns.",
        ],
    },
];
