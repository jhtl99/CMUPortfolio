export function Block({
  x,
  y,
  width,
  text,
  active = false,
}: {
  x: number;
  y: number;
  width: number;
  text: string;
  active?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={56}
        fill={active ? "var(--box)" : "var(--paper)"}
        stroke="var(--ink)"
      />
      <text x={x + width / 2} y={y + 34} textAnchor="middle">
        {text}
      </text>
    </g>
  );
}
