import { useEffect, useRef, useState } from "react";

function getPrefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return !!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
}

export function useReveal() {
  const ref = useRef(null);
  const [inView, setInView] = useState(() => getPrefersReducedMotion());

  useEffect(() => {
    if (inView) return;
    if (getPrefersReducedMotion()) return;

    const el = ref.current;
    if (!el) return;

    let cancelled = false;

    const obs = new IntersectionObserver(
      (entries) => {
        if (cancelled) return;
        if (entries[0]?.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    obs.observe(el);

    return () => {
      cancelled = true;
      obs.disconnect();
    };
  }, [inView]);

  return { ref, inView };
}
