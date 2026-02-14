import React, { useEffect, useMemo, useRef } from "react";

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ConfettiCanvas({ burst }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(0);

  const enabled = useMemo(() => {
    if (typeof window === "undefined") return false;
    return !prefersReducedMotion();
  }, []);

  useEffect(() => {
    if (!enabled) return;
    if (!burst) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    window.addEventListener("resize", resize);

    const pieces = Array.from({ length: 120 }).map(() => ({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * canvas.height * 0.2,
        vx: (Math.random() * 2 - 1) * 2.2,
        vy: 2.8 + Math.random() * 3.2,
        r: 2 + Math.random() * 4,
        rot: Math.random() * Math.PI,
        vr: (Math.random() * 2 - 1) * 0.2,
        life: 0,
        maxLife: 120 + Math.floor(Math.random() * 80),
            color: `hsl(${Math.floor(Math.random() * 360)} 90% 60%)`,
        }));


    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of pieces) {
        p.life += 1;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;

        // pequeño “drift”
        p.vx *= 0.99;
        p.vy *= 0.995;

        const alpha = 1 - p.life / p.maxLife;
        if (alpha <= 0) continue;

        ctx.save();
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(0, 0, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      const alive = pieces.some((p) => p.life < p.maxLife);
      if (alive) rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [burst, enabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 50,
      }}
    />
  );
}
