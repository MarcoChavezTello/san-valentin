import React from "react";
import { useReveal } from "../hooks/useReveal";

export function Hero({ loverName, yourName, tone, uptime, phrases }) {
  const { ref, inView } = useReveal();

  return (
    <section ref={ref} className={`section hero reveal ${inView ? "reveal--in" : ""}`}>
      <h1 className="hero__headline">
        {loverName}, tengo un PR para tu corazón 💘
      </h1>
      <p className="hero__sub">
        <strong>Reviewer:</strong> tú. <strong>Autor:</strong> {yourName}. <strong>Tono:</strong> {tone}. <br />
        Y sí… esto viene con pruebas, evidencia y una pregunta final.
      </p>

    <div className="badges" aria-label="Badges">
        <span className="badge">✅ build: successful</span>
        <span className="badge">🚀 deploy: feelings</span>
        <span className="badge">🧠 stack: ternura + nerd</span>

        {uptime.phase === "before" && (
            <>
            <span className="badge">⏳ inicia en: {uptime.toStartPretty}</span>
            <span className="badge">🗓 encendido: {uptime.start.toLocaleDateString("es-PE")}</span>
            <span className="badge">🛑 se apaga: {uptime.end.toLocaleDateString("es-PE")}</span>
            </>
        )}

        {uptime.phase === "running" && (
            <>
            <span className="badge">🟢 encendido</span>
            <span className="badge">⏱ uptime feliz: {uptime.elapsedPretty}</span>
            <span className="badge">⌛ restante: {uptime.remainingPretty}</span>
            </>
        )}

        {uptime.phase === "after" && (
            <>
            <span className="badge">🔴 apagado</span>
            <span className="badge">🧾 duró: {uptime.totalPretty}</span>
            <span className="badge">🛑 se apagó: {uptime.end.toLocaleDateString("es-PE")}</span>
            </>
        )}
    </div>


      <div className="phrases" aria-label="Frases">
        {phrases.slice(0, 4).map((t, idx) => (
          <div className="quote" key={idx}>
            <strong>♥</strong> {t}
          </div>
        ))}
      </div>
    </section>
  );
}
