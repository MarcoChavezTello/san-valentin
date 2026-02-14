import { useMemo, useState } from 'react'
import { CONFIG } from "./config";
import { useTheme } from "./hooks/useTheme";
import { useValentineWindow } from "./hooks/useValentineWindow";
import { ContainerCard } from "./components/ContainerCard";
import { HeaderBar } from "./components/HeaderBar";
import { Hero } from "./components/Hero";
import { Evidence } from "./components/Evidence";
import { Gallery } from "./components/Gallery";
import { Question } from "./components/Question";
import { FinalScreen } from "./components/FinalScreen";
import { ConfettiCanvas } from "./components/ConfettiCanvas";

export default function App() {
  const { theme, toggleTheme } = useTheme();
 const uptime = useValentineWindow(CONFIG.windowStart, CONFIG.windowEnd);

  const [result, setResult] = useState(null); // "yes" | "no" | null
  const [confettiBurst, setConfettiBurst] = useState(0);

  const shareText = useMemo(() => {
    return `💘 ${CONFIG.loverName}, aquí va la pregunta más importante del sprint:\n\n¿Quieres ser mi San Valentín?\n\n— ${CONFIG.yourSignature}`;
  }, []);

  const handleYes = () => {
    setResult("yes");
    setConfettiBurst((x) => x + 1);
  };

  const handleNo = () => {
    setResult("no");
  };

  const handleReset = () => setResult(null);

  return (
    <div className="app" data-theme={theme}>
      <ConfettiCanvas burst={confettiBurst} />

      <div className="bg" aria-hidden="true" />
      <HeaderBar theme={theme} onToggleTheme={toggleTheme} />

      <main className="main">
        <ContainerCard>
          {result === null && (
            <>
              <Hero
                loverName={CONFIG.loverName}
                yourName={CONFIG.yourName}
                tone={CONFIG.tone}
                uptime={uptime}
                phrases={CONFIG.keyPhrases}
              />
              <Evidence loverName={CONFIG.loverName} />
              <Gallery items={CONFIG.photos} />
              <Question
                loverName={CONFIG.loverName}
                onYes={handleYes}
                onNo={handleNo}
              />
              <footer className="footer">
                <div className="footer__line" />
                <div className="footer__content">
                  <span>
                    Hecho con 💻 + 💘 por <strong>{CONFIG.yourSignature}</strong>
                  </span>
                  <span className="footer__muted">
                    {uptime.phase === "running" ? (
                      <>Uptime feliz: <strong>{uptime.elapsedPretty}</strong> · Restante: <strong>{uptime.remainingPretty}</strong></>
                    ) : (
                      <>Ventana: <strong>{uptime.start.toLocaleDateString("es-PE")}</strong> → <strong>{uptime.end.toLocaleDateString("es-PE")}</strong></>
                    )}
                  </span>
                </div>
              </footer>
            </>
          )}

          {result !== null && (
            <FinalScreen
              result={result}
              loverName={CONFIG.loverName}
              signature={CONFIG.yourSignature}
              shareText={shareText}
              onBack={handleReset}
            />
          )}
        </ContainerCard>
      </main>
    </div>
  );
}
