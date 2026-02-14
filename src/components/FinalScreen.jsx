import { useMemo, useState } from "react";

export function FinalScreen({ result, loverName, signature, shareText, onBack }) {
  const [copied, setCopied] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const title = result === "yes"
    ? `¡YESSS! ${loverName} dijo SÍ 💘`
    : `Entiendo, ${loverName} 🥺`;

  const text = result === "yes"
    ? "Contrato aceptado ✅ Prometo amor, risas y aventuras… con deploys de fin de semana cuando se pueda."
    : "Gracias por leer esto igual. No pasa nada: te quiero bonito y con respeto. Si quieres, puedes volver y cambiar tu respuesta 😉";

  const panelText = useMemo(() => {
    if (result === "yes") return shareText;
    return `💬 Respuesta registrada:\n"${loverName} eligió: NO"\n\n— ${signature}`;
  }, [result, shareText, loverName, signature]);

  const copy = async () => {
  try {
    await navigator.clipboard.writeText(panelText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  } catch (err) {
    console.warn("No se pudo copiar el texto:", err);
  }
};

const copyLink = async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1200);
  } catch (err) {
    console.warn("No se pudo copiar el link:", err);
  }
};


  const nativeShare = async () => {
    if (!navigator.share) return;
    try {
      await navigator.share({
        title: "San Valentín 💘",
        text: shareText,
        url: window.location.href,
      });
    } catch (err) {
    console.warn("No se pudo compartir el mensaje:", err);
  }};

  return (
    <section className="final" aria-label="Pantalla final">
      <h1 className="final__title">{title}</h1>
      <p className="final__text">{text}</p>

      <div className="final__panel" aria-label="Texto para compartir">
        <pre>{panelText}</pre>

        <div className="final__row" style={{ justifyContent: "flex-start" }}>
          <button className="btn btn--primary" onClick={copy} aria-label="Copiar texto">
            {copied ? "Copiado ✅" : "Copiar texto"}
          </button>
          <button className="btn" onClick={copyLink} aria-label="Copiar link">
            {copiedLink ? "Link copiado ✅" : "Copiar link"}
          </button>
          {navigator.share && (
            <button className="btn" onClick={nativeShare} aria-label="Compartir">
              Compartir
            </button>
          )}
        </div>
      </div>

      <div className="final__row">
        <button className="btn" onClick={onBack} aria-label="Volver">
          ← Volver
        </button>
      </div>

      <p className="final__text" style={{ marginTop: 6 }}>
        — <strong>{signature}</strong>
      </p>
    </section>
  );
}

