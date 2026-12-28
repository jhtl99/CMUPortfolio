import { useEffect, useRef, useState } from "react";

// Plays with sound when the browser allows it, which it does after a click
// elsewhere on the site. On a direct visit it falls back to playing muted.
export function Film({
  src,
  poster,
  label,
}: {
  src: string;
  poster: string;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const film = ref.current;
    film.play().catch((error) => {
      if (error.name !== "NotAllowedError") return;
      film.muted = true;
      film.play().catch(() => undefined);
    });
  }, []);

  return (
    <div className="film">
      <video
        ref={ref}
        src={src}
        poster={poster}
        aria-label={label}
        controls
        playsInline
        preload="metadata"
        onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
      />
      {muted && (
        <button
          onClick={() => {
            const film = ref.current;
            film.muted = false;
            film.currentTime = 0;
            film.play();
          }}
        >
          Play with sound
        </button>
      )}
    </div>
  );
}
