import React from "react";

export function HeaderBar({ theme, onToggleTheme }) {
  return (
    <header className="header">
      <div className="header__inner">
        <div className="brand" aria-label="Marca">
          <span className="brand__dot" aria-hidden="true" />
          <span>San Valentín — modo ingeniero</span>
        </div>

        <button className="btn" onClick={onToggleTheme} aria-label="Cambiar modo oscuro">
          {theme === "dark" ? "☀️ Claro" : "🌙 Oscuro"}
        </button>
      </div>
    </header>
  );
}
