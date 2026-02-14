import React, { useState } from "react";
import { useReveal } from "../hooks/useReveal";

function PhotoCard({ src, caption }) {
  const [broken, setBroken] = useState(false);

  return (
    <div className="photoCard">
      {!broken ? (
        <img
          className="photoCard__img"
          src={src}
          alt={caption}
          loading="lazy"
          onError={() => setBroken(true)}
        />
      ) : (
        <div className="photoCard__fallback" aria-label="Foto pendiente">
          Foto pendiente 📷
        </div>
      )}
      <div className="photoCard__cap">{caption}</div>
    </div>
  );
}

export function Gallery({ items }) {
  const { ref, inView } = useReveal();

  return (
    <section ref={ref} className={`section gallery reveal ${inView ? "reveal--in" : ""}`}>
      <h2 className="section__title">Galería (nuestros highlights)</h2>
      <p className="section__muted">
        Cinco fotos, mil razones. Si alguna no carga, es porque falta subirla a <code>/public/fotos</code>.
      </p>

      <div className="gallery__grid" aria-label="Galería de fotos">
        {items.map((p, idx) => (
          <PhotoCard key={idx} src={p.src} caption={p.caption} />
        ))}
      </div>
    </section>
  );
}
