import React from "react";
import { useReveal } from "../hooks/useReveal";

export function Evidence({ loverName }) {
  const { ref, inView } = useReveal();

  const lines = [
    `feat(love): add ${loverName} to main branch`,
    "perf(distance): 5h bus -> 0ms cuando te veo",
    "chore(adventure): expand comfortZone boundaries (gracias a ti)",
    "fix(mood): patch aplicado con tu risa (estable ✅)",
    "docs(commitment): especificación del 'nosotros' en progreso",
    "refactor(heart): remove fear; keep you",
    "release: v1.0.0 — '¿Quieres ser mi San Valentín?'"
  ];

  const now = new Date();
  const date = now.toLocaleDateString("es-PE", { year: "numeric", month: "2-digit", day: "2-digit" });

  return (
    <section ref={ref} className={`section reveal ${inView ? "reveal--in" : ""}`}>
      <h2 className="section__title">Evidencia (logs reales, cero humo)</h2>
      <p className="section__muted">
        Un resumen tipo release notes… porque contigo todo merece documentación bonita.
      </p>

      <div className="codebox" role="region" aria-label="Logs de amor">
        <div>{`# ${date}  —  love-service`}</div>
        {lines.map((l, i) => (
          <div key={i}>{`- ${l}`}</div>
        ))}
      </div>
    </section>
  );
}
