import React from "react";

export function ContainerCard({ children }) {
  return (
    <section className="card" aria-label="Tarjeta principal">
      <div className="card__inner">{children}</div>
    </section>
  );
}
