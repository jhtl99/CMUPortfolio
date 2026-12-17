import { Block } from "./DiagramBlock";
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

  return {
    image: shapes,
    note: "Drag to load crates from the cab toward the rear. Orange marks the three most recent placements.",
  };
}

export function attention(mode: number) {
  const note = [
    "Separate operations compute scores, normalize them and combine values.",
    "Fusing the stages reduces memory traffic between operations.",
    "Splitting the cached sequence lets blocks work in parallel. More chunks also mean more partial results to combine.",
  ][mode];
  const image =
    mode === 2 ? (
      <>
        {[63, 148, 233].map((y, i) => (
          <g key={y}>
            <path
              d={`M117 176 L203 ${y + 28} H365 L441 176`}
              stroke={ink}
              fill="none"
            />
            <Block x={203} y={y} width={162} text={"Chunk " + (i + 1)} active />
          </g>
        ))}
        <Block x={11} y={148} width={106} text="KV" />
        <Block x={441} y={148} width={147} text="Reduce" />
      </>
    ) : (
      <g textAnchor="middle">
        <text x={300} y={78} style={{ fill: hot }}>
          {mode ? "ONE KERNEL" : "THREE STAGES"}
        </text>
        {mode === 1 && (
          <rect
            x={22}
            y={116}
            width={556}
            height={108}
            fill="none"
            stroke={hot}
          />
        )}
        <path d="M80 170 H520" stroke={ink} />
        {["Q × Kᵀ", "Softmax", "× V"].map((text, i) => (
          <Block
            key={text}
            x={41 + i * 190}
            y={142}
            width={138}
            text={text}
            active={mode === 1}
          />
        ))}
        <text x={300} y={270}>
          {mode
            ? "Intermediate values stay local"
            : "Intermediate scores → probabilities → output"}
        </text>
      </g>
    );
  return { image, note };
}
export function video(selected: number) {
  return {
    image: (
      <>
        {[54, 60.3].map((score, index) => (
          <g key={score} transform={`translate(38 ${75 + 120 * index})`}>
            <text>{index ? "Event log + key frames" : "Baseline"}</text>
            <text x={524} textAnchor="end">
              {score.toFixed(1)}%
            </text>
            <rect y={18} width={524} height={42} stroke={ink} fill="none" />
            <rect
              y={18}
              width={(524 * score) / 100}
              height={42}
              fill={index === selected ? box : "#999"}
            />
          </g>
        ))}
        <text x={38} y={302}>
          0%
        </text>
        <text x={562} y={302} textAnchor="end">
          100%
        </text>
      </>
    ),
    note: selected
      ? "The combined memory gained 6.3 percentage points without additional training."
      : "The baseline answered 54.0% of questions about earlier events correctly.",
  };
}
export function memory(step: number) {
  const trace = ["A", "C", "B", "A", "C", "B", "A", "C"];
  return {
    image: (
      <>
        <text x={28} y={89}>
          Earlier accesses
        </text>
        {trace.map((letter, i) => (
          <g
            key={i}
            transform={`translate(${28 + i * 69} 129)`}
            textAnchor="middle"
          >
            <rect
              width={60}
              height={68}
              fill={i === step ? box : paper}
              stroke={ink}
            />
            <text x={30} y={42}>
              {i <= step ? letter : "·"}
            </text>
            {i === step && (
              <>
                <path d="M30 72 V109" stroke={hot} />
                <text x={30} y={134} style={{ fill: hot }}>
                  Next
                </text>
              </>
            )}
          </g>
        ))}
      </>
    ),
    note: `After ${trace.slice(0, step).join(" → ")}, the repeating pattern suggests ${trace[step]}. A correct prediction gives the system time to fetch data early.`,
  };
}
export function routing(selected: number) {
  return {
    image: (
      <>
        {["Keep", "LLM review", "Filter"].map((text, i) => (
          <g key={text}>
            <path
              d={`M213 176 L350 ${79 + i * 97}`}
              stroke={i === selected ? hot : ink}
              strokeDasharray={i === selected ? "none" : "3 6"}
            />
            <Block
              x={350}
              y={51 + 97 * i}
              width={208}
              text={text}
              active={i === selected}
            />
          </g>
        ))}
        <Block x={37} y={148} width={176} text="Classifier" />
      </>
    ),
    note: [
      "The first pass confidently keeps this clip.",
      "The classifier is unsure. Only this route needs an LLM call.",
      "The first pass confidently filters this clip.",
    ][selected],
  };
}
export function contract(selected: number) {
  return {
    image: (
      <>
        <rect
          x={76}
          y={33}
          width={448}
          height={288}
          fill={paper}
          stroke={ink}
        />
        <text x={105} y={73}>
          SAMPLE AGREEMENT
        </text>
        <path d="M105 90 H489" stroke={ink} />
        <rect
          x={100}
          y={110 + selected * 49}
          width={389}
          height={37}
          fill={box}
        />
        {[
          "The customer pays a fixed fee",
          "of $900 for twelve months",
          "of access to the service.",
        ].map((text, i) => (
          <text key={text} x={109} y={136 + i * 49}>
            {text}
          </text>
        ))}
        <text x={105} y={294} style={{ fill: hot }}>
          {["Quoted clause", "Example rule", "Suggested label"][selected]}
        </text>
      </>
    ),
    note: [
      "The phrase “pays a fixed fee” provides evidence for the flag.",
      "An example rule flags a specified price tied to a defined service period.",
      "The suggested concept is a fixed fee for time-based access. Reviewers can trace it back to the clause and rule.",
    ][selected],
  };
}
