import type { ReactElement } from "react";
const ink = "var(--ink)",
  hot = "var(--hot)",
  box = "var(--box)",
  paper = "var(--paper)";
export function truck(n: number) {
  // Project the truck bed and cargo from the same isometric coordinates.
  const pt = (x: number, y: number, z: number): [number, number] => [
    187 + x * 43 - y * 37,
    123 + x * 17 + y * 20 - z * 41,
  ];
  const shapes: ReactElement[] = [];
  function poly(points: number[][], color: string, opacity = 1) {
    shapes.push(
      <polygon
        key={shapes.length}
        points={points.map(([x, y, z]) => pt(x, y, z).join(",")).join(" ")}
        fill={color}
        fillOpacity={opacity}
        stroke={ink}
        strokeWidth={1.3}
      />,
    );
  }
  function line(
    x: number,
    y: number,
    x2: number,
    y2: number,
    color: string,
    dash?: string,
  ) {
    shapes.push(
      <line
        key={shapes.length}
        x1={x}
        y1={y}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeDasharray={dash}
      />,
    );
  }
  function cube(x, y, z, w, d, h, c) {
    const X = x + w,
      Y = y + d,
      Z = z + h;
    const front = [
        [x, Y, z],
        [X, Y, z],
        [X, Y, Z],
        [x, Y, Z],
      ],
      side = [
        [X, y, z],
        [X, Y, z],
        [X, Y, Z],
        [X, y, Z],
      ],
      top = [
        [x, y, Z],
        [X, y, Z],
        [X, Y, Z],
        [x, Y, Z],
      ];
    poly(front, c);
    poly(side, c);
    poly(side, "black", 0.21);
    poly(top, c);
    poly(top, "white", 0.24);
  }
  cube(-0.12, -0.08, -0.23, 7.95, 3.16, 0.23, paper);
  for (const i of [0.65, 1.5, 6.95]) {
    const [x, y] = pt(i, 3.1, -0.46);
    shapes.push(
      <g key={shapes.length}>
        <ellipse cx={x} cy={y} rx={17} ry={21} fill={ink} />
        <ellipse cx={x} cy={y} rx={8} ry={11} stroke={paper} fill="none" />
      </g>,
    );
  }
  for (let y = 0; y < 3; y++)
    for (let x = 0; x < 6; x++) {
      const rank = (5 - x) * 3 + [1, 0, 2][y];
      if (rank < n) {
        const h = [1.4, 1.9, 1.1, 1.55, 2.1][(x + 2 * y) % 5];
        cube(
          x + 0.03,
          y + 0.03,
          0,
          0.94,
          0.94,
          h,
          rank >= n - 3 ? box : "#b3b5ad",
        );
        line(...pt(x + 0.5, y + 0.03, h), ...pt(x + 0.5, y + 0.97, h), "#666");
      }
    }
  for (const y of [0, 3]) {
    line(...pt(0, y, 2.35), ...pt(6, y, 2.35), ink, "4 5");
    for (const x of [0, 6]) line(...pt(x, y, 0), ...pt(x, y, 2.35), ink, "4 5");
  }
  for (const x of [0, 6])
    line(...pt(x, 0, 2.35), ...pt(x, 3, 2.35), ink, "4 5");

  // The cab is nearest the viewer, so it goes on last to cover the cargo.
  cube(6.25, 0, 0, 1.55, 3, 1.48, paper);
  cube(6.25, 0, 1.48, 1.55, 3, 0.18, paper);
  poly(
    [
      [7.81, 0.13, 0.72],
      [7.81, 2.87, 0.72],
      [7.81, 2.87, 1.37],
      [7.81, 0.13, 1.37],
    ],
    ink,
  );
  poly(
    [
      [6.5, 3.01, 0.72],
      [7.58, 3.01, 0.72],
      [7.58, 3.01, 1.37],
      [6.5, 3.01, 1.37],
    ],
    ink,
  );
  cube(7.81, 0.12, 0.08, 0.09, 2.76, 0.25, ink);

  return {
    image: shapes,
    note: "Drag to load crates from the cab toward the rear. Yellow marks the three most recent placements.",
  };
}
