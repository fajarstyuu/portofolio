"use client";

import { useEffect, useRef } from "react";

/* ─── CLI lines pool ─────────────────────────────────────────── */
const LINES = [
    "$ git clone https://github.com/rizkyfsatriya/porto3.git",
    "Cloning into 'porto3'...",
    "remote: Enumerating objects: 312, done.",
    "remote: Counting objects: 100% (312/312), done.",
    "remote: Compressing objects: 100% (198/198), done.",
    "Receiving objects: 100% (312/312), 4.82 MiB | 9.1 MiB/s, done.",
    "$ cd porto3 && npm install",
    "added 847 packages in 11.6s",
    "$ npm run build",
    "▲ Next.js 16.1.6 (Turbopack)",
    "✓ Compiled successfully in 597ms",
    "✓ Linting and checking validity of types",
    "✓ Collecting page data",
    "✓ Generating static pages (4/4)",
    "$ git add -A && git commit -m 'feat: hero typing animation'",
    "[main 3a7f2e1] feat: hero typing animation",
    " 3 files changed, 124 insertions(+), 12 deletions(-)",
    "$ git push origin main",
    "Enumerating objects: 9, done.",
    "To github.com:rizkyfsatriya/porto3.git",
    "   d4c1a8f..3a7f2e1  main -> main",
    "$ docker build -t rizkyfsatriya/app:latest .",
    "Step 1/8 : FROM node:20-alpine",
    "Step 2/8 : WORKDIR /app",
    "Step 3/8 : COPY package*.json ./",
    "Step 4/8 : RUN npm ci --only=production",
    "Step 5/8 : COPY . .",
    "Step 6/8 : RUN npm run build",
    "Step 7/8 : EXPOSE 3000",
    "Step 8/8 : CMD [\"npm\", \"start\"]",
    "Successfully built c4a91f2d3e7b",
    "$ docker push rizkyfsatriya/app:latest",
    "latest: digest: sha256:9f3e... size: 1778",
    "$ kubectl apply -f k8s/deployment.yaml",
    "deployment.apps/api configured",
    "service/api-lb unchanged",
    "ingress.networking.k8s.io/api configured",
    "$ kubectl rollout status deployment/api",
    "Waiting for deployment 'api' rollout to finish...",
    "deployment 'api' successfully rolled out",
    "$ pytest tests/ -v --cov=app",
    "collected 124 items",
    "tests/test_auth.py::test_login PASSED",
    "tests/test_auth.py::test_register PASSED",
    "tests/test_api.py::test_health_check PASSED",
    "124 passed, 0 failed in 3.42s",
    "$ prisma db push",
    "Environment variables loaded from .env",
    "Prisma schema loaded from prisma/schema.prisma",
    "✓ Your database is now in sync with your schema",
    "$ eslint src/ --fix && prettier --write .",
    "✓ 0 problems (0 errors, 0 warnings)",
    "$ curl -s https://rizkyfsatriya.dev/api/health",
    '{"status":"ok","version":"1.4.2","uptime":99.97}',
    "$ node scripts/seed.js --env=production",
    "✓ Seeding database...",
    "✓ Created 24 records in 0.34s",
    "$ python manage.py migrate --run-syncdb",
    "  Applying auth.0001_initial... OK",
    "  Applying contenttypes.0001_initial... OK",
    "  Applying sessions.0001_initial... OK",
    "$ redis-cli PING",
    "PONG",
    "$ pm2 start ecosystem.config.js",
    "┌─────┬─────────────┬─────────┬──────┬───────────┐",
    "│ id  │ name        │ mode    │ pid  │ status    │",
    "│ 0   │ api-server  │ cluster │ 8217 │ online    │",
    "└─────┴─────────────┴─────────┴──────┴───────────┘",
];

interface Column {
    x: number;
    y: number;
    lineIndex: number;
    charIndex: number;
    speed: number;
    timer: number;
    lines: string[];
    opacity: number;
}

export default function CliBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const LINE_H = 18;
        const FONT_SIZE = 11;
        const FONT = `${FONT_SIZE}px 'Geist Mono', 'Courier New', monospace`;

        const makeColumnLines = (): string[] =>
            [...LINES].sort(() => Math.random() - 0.5);

        let cols: Column[] = [];
        let animId = 0;
        let lastTs = 0;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            const colCount = Math.max(2, Math.floor(canvas.width / 320));
            const colWidth = canvas.width / colCount;

            cols = Array.from({ length: colCount }, (_, i): Column => ({
                x: colWidth * i + colWidth * 0.15 + Math.random() * colWidth * 0.3,
                y: Math.random() * (canvas.height * 0.8),
                lineIndex: 0,
                charIndex: 0,
                speed: 28 + Math.random() * 30,
                timer: 0,
                lines: makeColumnLines(),
                opacity: 0.12 + Math.random() * 0.10,
            }));
        };

        const tick = (ts: number) => {
            const dt = ts - lastTs;
            lastTs = ts;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.font = FONT;

            for (const col of cols) {
                col.timer += dt;

                const currentLine = col.lines[col.lineIndex % col.lines.length] ?? "";
                if (col.timer >= col.speed) {
                    col.timer = 0;
                    col.charIndex++;
                    if (col.charIndex > currentLine.length + 4) {
                        col.charIndex = 0;
                        col.lineIndex++;
                        col.y += LINE_H;
                    }
                }

                if (col.y > canvas.height + LINE_H * 4) {
                    col.y = -LINE_H * 2;
                    col.lineIndex = 0;
                    col.charIndex = 0;
                    col.lines = makeColumnLines();
                    col.opacity = 0.10 + Math.random() * 0.12;
                    col.speed = 28 + Math.random() * 30;
                }

                const totalCompleted = col.lineIndex % col.lines.length;
                for (let li = 0; li < totalCompleted; li++) {
                    const lineText = col.lines[li % col.lines.length] ?? "";
                    const lineY = col.y - (totalCompleted - li) * LINE_H;
                    if (lineY < -LINE_H || lineY > canvas.height) continue;

                    const age = totalCompleted - li;
                    const fadeAlpha = col.opacity * Math.max(0, 1 - age / 22);
                    if (fadeAlpha <= 0.005) continue;

                    const isCommand = lineText.startsWith("$");
                    ctx.fillStyle = isCommand
                        ? `rgba(255,255,255,${fadeAlpha})`
                        : `rgba(120,255,160,${fadeAlpha * 0.75})`;
                    ctx.fillText(lineText, col.x, lineY);
                }

                const typingText = currentLine.slice(0, col.charIndex);
                const typingY = col.y;
                if (typingY >= 0 && typingY <= canvas.height) {
                    const isCommand = currentLine.startsWith("$");
                    ctx.fillStyle = isCommand
                        ? `rgba(255,255,255,${col.opacity})`
                        : `rgba(120,255,160,${col.opacity * 0.85})`;
                    ctx.fillText(typingText, col.x, typingY);

                    if (
                        Math.floor(Date.now() / 500) % 2 === 0 &&
                        col.charIndex <= currentLine.length
                    ) {
                        const textW = ctx.measureText(typingText).width;
                        ctx.fillStyle = `rgba(255,255,255,${col.opacity})`;
                        ctx.fillRect(col.x + textW + 1, typingY - FONT_SIZE + 2, 2, FONT_SIZE);
                    }
                }
            }

            animId = requestAnimationFrame(tick);
        };

        resize();
        animId = requestAnimationFrame((ts) => {
            lastTs = ts;
            tick(ts);
        });

        window.addEventListener("resize", resize);
        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 w-full h-full pointer-events-none z-0"
            aria-hidden="true"
        />
    );
}
