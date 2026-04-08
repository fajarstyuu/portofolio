import type { Project } from "@/app/lib/types";

/* ─── Projects data source ──────────────────────────────────── */
export const PROJECTS: Project[] = [
    {
        year: 2025,
        title: "Porto3 — Personal Portfolio",
        description:
            "Modern developer portfolio built with Next.js 16 and Tailwind CSS v4. Features a terminal-inspired hero section with typing animations, project carousel, and dark monospace aesthetic.",
        tech: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
        link: "#",
        repo: "https://github.com/rizkyfsatriya",
        status: "Live",
    },
    {
        year: 2024,
        title: "TaskFlow — Project Management App",
        description:
            "Full-stack task management application with real-time collaboration. Supports drag-and-drop boards, role-based access, and rich text comments.",
        tech: ["React", "Node.js", "PostgreSQL", "Socket.io", "Docker"],
        link: "#",
        repo: "https://github.com/rizkyfsatriya",
        status: "Live",
    },
    {
        year: 2024,
        title: "DataBridge — ETL Pipeline Tool",
        description:
            "Automated ETL pipeline that synchronises data across multiple databases and cloud storage services. Includes a visual builder for non-engineers.",
        tech: ["Python", "FastAPI", "Apache Airflow", "AWS S3"],
        link: "#",
        repo: "https://github.com/rizkyfsatriya",
        status: "In Progress",
    },
    {
        year: 2023,
        title: "OpenMarket — E-commerce Platform",
        description:
            "Scalable e-commerce solution with dynamic product listings, payment integration, order tracking, and seller analytics dashboard.",
        tech: ["Next.js", "Prisma", "Stripe", "Redis", "PostgreSQL"],
        link: "#",
        repo: "https://github.com/rizkyfsatriya",
        status: "Live",
    },
    {
        year: 2023,
        title: "SentimentLens — NLP Analyser",
        description:
            "Natural language processing tool for analysing customer reviews. Classifies sentiment, extracts key topics, and visualises trends over time.",
        tech: ["Python", "scikit-learn", "FastAPI", "React", "Chart.js"],
        link: "#",
        repo: "https://github.com/rizkyfsatriya",
        status: "Archived",
    },
    {
        year: 2022,
        title: "DevOps Dashboard — CI/CD Monitor",
        description:
            "Centralised dashboard for monitoring multiple CI/CD pipelines. Aggregates build statuses, deployment logs, and alerts across GitHub Actions and GitLab CI.",
        tech: ["Vue.js", "Node.js", "GraphQL", "MongoDB"],
        link: "#",
        repo: "https://github.com/rizkyfsatriya",
        status: "Archived",
    },
];
