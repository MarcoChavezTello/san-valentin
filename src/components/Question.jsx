import React, { useMemo, useRef, useState } from "react";
import { useReveal } from "../hooks/useReveal";

export function Question({ loverName, onYes, onNo }) {
  const { ref, inView } = useReveal();

  const [dodges, setDodges] = useState(0);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const noZoneRef = useRef(null);
  const noBtnRef = useRef(null);

  const noLabel = useMemo(() => {
    if (dodges >= 6) return "Ok ya… hablemos 😅";
    if (dodges >= 3) return "¿Segura? 🥺";
    return "No 😅";
  }, [dodges]);

  const hint = useMemo(() => {
    if (dodges >= 6) return "Prometo no insistir más… (bueno, poquito).";
    if (dodges >= 3) return "Ese botón está raro… como que no quiere.";
    return "Elige con calma (y con cariño).";
  }, [dodges]);

  const moveNo = () => {
  // Accesibilidad: si navega con teclado (focus), NO lo movemos.
  const active = document.activeElement;
  if (active && noBtnRef.current && active === noBtnRef.current) return;

  const zone = noZoneRef.current;
  const btn = noBtnRef.current;
  if (!zone || !btn) return;

  const zr = zone.getBoundingClientRect();
  const br = btn.getBoundingClientRect();

  const maxX = Math.max(0, zr.width - br.width);
  const maxY = Math.max(0, zr.height - br.height);

  // Si no hay espacio real para moverse, hacemos “micro-jitter”
  const x = maxX > 0 ? Math.random() * maxX : (Math.random() * 10);
  const y = maxY > 0 ? Math.random() * maxY : (Math.random() * 6);

  setPos({ x, y });
  setDodges((d) => d + 1);
};


  const handleNoClick = () => {
    // Después de varios intentos, dejamos una salida amable y directa.
    if (dodges >= 6) onNo();
    else moveNo();
  };

  return (
    <section ref={ref} className={`section reveal ${inView ? "reveal--in" : ""}`}>
      <h2 className="section__title">Pregunta final (la importante)</h2>

      <div className="question" role="region" aria-label="Pregunta final">
        <p className="question__title">
          {loverName}, ¿quieres ser mi <strong>San Valentín</strong>? 💘
        </p>
        <p className="question__hint">{hint}</p>

        <div className="actions" aria-label="Acciones">
          <button className="btn btn--primary" onClick={onYes} aria-label="Responder sí">
            Sí 💘
          </button>

          <div className="noZone" ref={noZoneRef} aria-label="Zona del botón no">
            <button
              ref={noBtnRef}
              className="btn btn--ghost noBtn"
              onPointerEnter={moveNo}
              onPointerDown={() => {
                if (dodges < 6) moveNo();
                }}
              onClick={handleNoClick}
              style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
              aria-label="Responder no"
              title={dodges < 6 ? "Pista: intenta atraparlo 😅" : "Ok, lo dejo quieto…"}
            >
              {noLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
