import { useEffect, useMemo, useState } from "react";

function diffParts(ms) {
  const sec = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(sec / 86400);
  const hours = Math.floor((sec % 86400) / 3600);
  const mins = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return { days, hours, mins, s };
}

function pretty(ms) {
  const p = diffParts(ms);
  return `${p.days}d ${p.hours}h ${p.mins}m ${p.s}s`;
}

export function useValentineWindow(startDateStr, endDateStr) {
  const start = useMemo(() => new Date(`${startDateStr}T00:00:00`), [startDateStr]);
  const end = useMemo(() => new Date(`${endDateStr}T00:00:00`), [endDateStr]);

  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const startMs = start.getTime();
  const endMs = end.getTime();
  const nowMs = now.getTime();

  const phase =
    nowMs < startMs ? "before" :
    nowMs >= endMs ? "after" :
    "running";

  const toStartMs = Math.max(0, startMs - nowMs);
  const elapsedMs = Math.max(0, nowMs - startMs);
  const remainingMs = Math.max(0, endMs - nowMs);
  const totalMs = Math.max(0, endMs - startMs);

  return {
    phase,
    start,
    end,
    toStartPretty: pretty(toStartMs),
    elapsedPretty: pretty(elapsedMs),
    remainingPretty: pretty(remainingMs),
    totalPretty: pretty(totalMs),
  };
}
