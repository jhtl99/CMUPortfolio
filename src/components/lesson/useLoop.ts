import { useEffect, useRef, useState } from "react";

// Steps through `total` frames on a timer. It stops while the figure is off
// screen, and starts paused on `rest` for readers who prefer reduced motion.
export function useLoop(total: number, interval: number, rest = total - 1) {
  const reduced = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ref = useRef<HTMLElement>(null);
  const [frame, setFrame] = useState(() => (reduced() ? rest : 0));
  const [playing, setPlaying] = useState(() => !reduced());
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    const timer = setInterval(
      () => setFrame((current) => (current + 1) % total),
      interval,
    );
    return () => clearInterval(timer);
  }, [playing, visible, total, interval]);

  return {
    ref,
    frame,
    playing,
    toggle: () => setPlaying((value) => !value),
    step: () => {
      setPlaying(false);
      setFrame((current) => (current + 1) % total);
    },
  };
}
