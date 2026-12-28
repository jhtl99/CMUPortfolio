import { Figure } from "./Lesson";
import { useLoop } from "./useLoop";

const slots = 12;
const recording = 20;

export function RingFigure() {
  // Twelve 5-second pieces. Recording wraps around until the button is pressed.
  const loop = useLoop(recording + 9, 420);
  const head = Math.min(loop.frame, recording);
  const saved = loop.frame > recording;
  const seconds = (head + 1) * 5;

  function slice(i: number) {
    const angle = (n: number) => (n / slots) * 2 * Math.PI - Math.PI / 2;
    const point = (radius: number, a: number) =>
      `${150 + radius * Math.cos(a)} ${150 + radius * Math.sin(a)}`;
    const [from, to] = [angle(i) + 0.02, angle(i + 1) - 0.02];
    return `M${point(138, from)}A138 138 0 0 1 ${point(138, to)}L${point(88, to)}A88 88 0 0 0 ${point(88, from)}Z`;
  }
  // The newest piece written to each slot.
  const written = (i: number) =>
    i > head ? -1 : i + slots * Math.floor((head - i) / slots);

  return (
    <Figure
      loop={loop}
      label="Twelve five-second pieces sit in a ring. New video overwrites the oldest piece. When the button is pressed, all twelve are kept, which is the last 60 seconds."
      caption={
        saved ? (
          <>
            <strong>Button pressed.</strong> The last 60 seconds are safe, from{" "}
            {seconds - 60} s to {seconds} s.
          </>
        ) : seconds > 60 ? (
          <>
            <strong>Recording at {seconds} s.</strong> New video replaces the
            oldest piece.
          </>
        ) : (
          <>
            <strong>Recording at {seconds} s.</strong> The ring is still
            filling.
          </>
        )
      }
    >
      <svg className="minute" viewBox="0 0 300 300" aria-hidden="true">
        {Array.from({ length: slots }, (_, i) => {
          const piece = written(i);
          const now = i === head % slots && !saved;
          const middle = ((i + 0.5) / slots) * 2 * Math.PI - Math.PI / 2;
          return (
            <g key={i}>
              <path
                d={slice(i)}
                stroke="var(--ink)"
                fill={
                  piece < 0
                    ? "#fff"
                    : now
                      ? "var(--hot)"
                      : saved
                        ? "var(--box)"
                        : "var(--ink)"
                }
              />
              {piece >= 0 && (
                <text
                  x={150 + 113 * Math.cos(middle)}
                  y={154 + 113 * Math.sin(middle)}
                  textAnchor="middle"
                  style={{ fontSize: 13, fill: saved ? "var(--ink)" : "#fff" }}
                >
                  {(piece + 1) * 5}
                </text>
              )}
            </g>
          );
        })}
        <text x={150} y={146} textAnchor="middle" style={{ fontSize: 26 }}>
          {saved ? "Saved" : `${seconds} s`}
        </text>
        <text x={150} y={170} textAnchor="middle" style={{ fontSize: 14 }}>
          {saved ? "60 seconds" : "recording"}
        </text>
      </svg>
    </Figure>
  );
}

// One frame arrives per tick. The card writes up to two, but stalls now and then.
const depth = 12;
const ticks: { waiting: number; busy: boolean; written: number }[] = [];
{
  let waiting = 0;
  let written = 0;
  for (let tick = 0; tick < 32; tick++) {
    const busy = tick >= 7 && tick < 16;
    waiting++;
    const moved = busy ? 0 : Math.min(waiting, 2);
    waiting -= moved;
    written += moved;
    ticks.push({ waiting, busy, written });
  }
}

export function QueueFigure() {
  const loop = useLoop(ticks.length, 420, 12);
  const { waiting, busy, written } = ticks[loop.frame];
  return (
    <Figure
      loop={loop}
      label="Frames arrive from the camera at a steady rate. When the memory card pauses, frames wait in a queue. When it recovers, the queue drains and nothing is lost."
      caption={
        <>
          <strong>
            {busy
              ? "The card is busy."
              : waiting
                ? "The card is catching up."
                : "The card is keeping up."}
          </strong>{" "}
          {busy
            ? "New frames wait in memory."
            : waiting
              ? "The queue drains faster than it fills."
              : "Frames pass straight through."}
        </>
      }
    >
      <div className="queue">
        <div>
          <span>Camera</span>
          <b>{loop.frame + 1} frames in</b>
        </div>
        <div>
          <span>Queue in memory</span>
          <div>
            {Array.from({ length: depth }, (_, i) => (
              <i key={i} className={i < waiting ? "again" : ""} />
            ))}
          </div>
        </div>
        <div className={busy ? "busy" : ""}>
          <span>microSD card</span>
          <b>{busy ? "Busy" : `${written} written`}</b>
        </div>
      </div>
    </Figure>
  );
}
