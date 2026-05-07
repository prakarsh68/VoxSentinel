import { useEffect, useRef } from "react";

interface Props {
  /** dark=true fills the canvas with the landing page gradient; false = transparent */
  dark?: boolean;
}

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  ps: number;
}

export default function GraphBackground({ dark = false }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const darkRef = useRef(dark);

  darkRef.current = dark;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;

    let W = 0;
    let H = 0;

    const nodes: Node[] = [];

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };

    const spawn = () => {
      nodes.length = 0;

      const count = Math.min(
        110,
        Math.max(70, Math.floor((W * H) / 13000))
      );

      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * W,
          y: Math.random() * H,

          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,

          r: 1.8 + Math.random() * 3.2,

          phase: Math.random() * Math.PI * 2,

          ps: 0.008 / (1 + Math.random() * 1.2),
        });
      }
    };

    /* reduced line density */
    const MAX_DIST = 220;

    const frame = () => {
      const isDark = darkRef.current;

      ctx.clearRect(0, 0, W, H);

      /* ─────────────────────────────────────────────
         BACKGROUND
      ───────────────────────────────────────────── */

      if (isDark) {
        const bg = ctx.createLinearGradient(0, 0, 0, H);

        bg.addColorStop(0, "#070b14");
        bg.addColorStop(0.45, "#0d1422");
        bg.addColorStop(1, "#131c2c");

        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);
      }

      /* ─────────────────────────────────────────────
         NODE MOVEMENT
      ───────────────────────────────────────────── */

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;

        n.phase += n.ps;

        if (n.x < 0 || n.x > W) {
          n.vx *= -1;
          n.x = Math.max(0, Math.min(W, n.x));
        }

        if (n.y < 0 || n.y > H) {
          n.vy *= -1;
          n.y = Math.max(0, Math.min(H, n.y));
        }
      }

      /* ─────────────────────────────────────────────
         COLOR CONFIG
      ───────────────────────────────────────────── */

      const rgb = isDark
        ? "255,255,255"
        : "120,190,255";

      const eAlpha = isDark
        ? 0.28
        : 0.22;

      const nBase = isDark
        ? 0.72
        : 0.64;

      /* ─────────────────────────────────────────────
         EDGES
      ───────────────────────────────────────────── */

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;

          const d = Math.hypot(dx, dy);

          if (d < MAX_DIST) {
            const prox = 1 - d / MAX_DIST;

            const pAvg =
              (
                (
                  Math.sin(nodes[i].phase) +
                  Math.sin(nodes[j].phase)
                ) / 2 + 1
              ) * 0.5;

            const alpha =
              (
                eAlpha *
                prox *
                (0.7 + pAvg * 0.6)
              ).toFixed(3);

            ctx.beginPath();

            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);

            ctx.strokeStyle = `rgba(${rgb},${alpha})`;

            /* softer lines */
            ctx.lineWidth = 0.45 + prox * 0.35;

            ctx.stroke();
          }
        }
      }

      /* ─────────────────────────────────────────────
         NODES
      ───────────────────────────────────────────── */

      for (const n of nodes) {
        const pulse =
          (Math.sin(n.phase) + 1) * 0.5;

        const alpha =
          nBase * (0.6 + pulse * 0.75);

        const r =
          n.r * (1 + pulse * 0.32);

        /* glow */

        const glow = ctx.createRadialGradient(
          n.x,
          n.y,
          0,
          n.x,
          n.y,
          r * 10
        );

        glow.addColorStop(
          0,
          `rgba(${rgb},${(alpha * 0.24).toFixed(3)})`
        );

        glow.addColorStop(
          1,
          `rgba(${rgb},0)`
        );

        ctx.beginPath();

        ctx.arc(
          n.x,
          n.y,
          r * 10,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = glow;

        ctx.fill();

        /* core */

        ctx.beginPath();

        ctx.arc(
          n.x,
          n.y,
          r,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = `rgba(${rgb},${alpha.toFixed(3)})`;

        ctx.fill();
      }

      raf = requestAnimationFrame(frame);
    };

    resize();
    spawn();
    frame();

    const onResize = () => {
      resize();
      spawn();
    };

    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none graph-bg-canvas"
      aria-hidden="true"
    />
  );
}