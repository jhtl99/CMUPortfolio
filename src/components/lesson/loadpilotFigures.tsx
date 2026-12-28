import { Figure } from "./Lesson";
import { useLoop } from "./useLoop";

// The demo manifest from the video.
const cargo = [
  { name: "Bagged cement", size: "48 × 40 × 40", count: 8, each: 2304.5 },
  { name: "Copy paper", size: "48 × 40 × 45", count: 30, each: 746.4 },
  { name: "Large carton", size: "24 × 20 × 18", count: 2, each: 37.5 },
  { name: "55 gal drum", size: "24 × 24 × 36", count: 6, each: 423.3 },
  { name: "Boxed washer", size: "30 × 30 × 42", count: 2, each: 184.9 },
];

export function ManifestFigure() {
  const loop = useLoop(cargo.length + 4, 1100);
  const read = Math.min(loop.frame, cargo.length);
  const done = cargo.slice(0, read);
  const pieces = done.reduce((sum, item) => sum + item.count, 0);
  const weight = done.reduce((sum, item) => sum + item.count * item.each, 0);
  return (
    <Figure
      loop={loop}
      label="Five manifest rows are read one at a time. Each becomes an item with a size, count and weight, reaching 48 pieces and 43,812.6 pounds."
      caption={
        <>
          <strong>
            {pieces} pieces,{" "}
            {weight.toLocaleString("en-US", {
              minimumFractionDigits: 1,
              maximumFractionDigits: 1,
            })}{" "}
            lb.
          </strong>{" "}
          {read === cargo.length
            ? "That matches the total printed on the manifest."
            : "Each row becomes something the planner can place."}
        </>
      }
    >
      <table className="manifest">
        <thead>
          <tr>
            <th scope="col">Item</th>
            <th scope="col">Size (in)</th>
            <th scope="col">Count</th>
            <th scope="col">Each (lb)</th>
          </tr>
        </thead>
        <tbody>
          {cargo.map((item, i) => (
            <tr
              key={item.name}
              className={i < read ? "read" : i === read ? "reading" : ""}
            >
              <th scope="row">{item.name}</th>
              <td>{item.size}</td>
              <td>{item.count}</td>
              <td>{item.each.toLocaleString("en-US")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Figure>
  );
}

// Weights in thousands of pounds, and where each box starts along the trailer.
const layouts = [
  { name: "Heaviest first", boxes: [6, 5, 4, 3, 2, 2], start: 0 },
  { name: "Spread around the middle", boxes: [2, 4, 6, 5, 3, 2], start: 2.6 },
];
const front = 1;
const rear = 10;

export function BalanceFigure() {
  const loop = useLoop(6 + 6, 700);
  const placed = Math.min(loop.frame + 1, 6);
  return (
    <Figure
      loop={loop}
      label="Two trailers carry the same six boxes. Loading the heaviest at the front puts most of the weight on the front support. Spreading them around the middle shares it almost evenly."
      caption="The same six boxes both times. The red marker is the center of gravity."
    >
      <div className="pair">
        {layouts.map(({ name, boxes, start }) => {
          const loaded = boxes.slice(0, placed);
          const total = loaded.reduce((sum, weight) => sum + weight, 0);
          const center =
            loaded.reduce(
              (sum, weight, i) => sum + weight * (start + i + 0.5),
              0,
            ) / total;
          const onRear = Math.max(0, (center - front) / (rear - front));
          const x = (position: number) => 8 + position * 24;
          return (
            <div key={name}>
              <h3>{name}</h3>
              <svg viewBox="0 0 304 132" aria-hidden="true">
                <path
                  d={`M8 14V92H296V14Z`}
                  fill="none"
                  stroke="var(--ink)"
                  strokeDasharray="4 4"
                />
                {loaded.map((weight, i) => (
                  <g key={i}>
                    <rect
                      x={x(start + i) + 1}
                      y={92 - weight * 11}
                      width={22}
                      height={weight * 11}
                      fill={i === placed - 1 ? "var(--box)" : "var(--ink)"}
                      stroke="var(--ink)"
                    />
                    <text
                      x={x(start + i) + 12}
                      y={87}
                      textAnchor="middle"
                      style={{
                        fontSize: 11,
                        fill: i === placed - 1 ? "var(--ink)" : "#fff",
                      }}
                    >
                      {weight}
                    </text>
                  </g>
                ))}
                <path d="M4 93H300" stroke="var(--ink)" strokeWidth={3} />
                {[front, rear].map((at) => (
                  <circle key={at} cx={x(at)} cy={105} r={9} fill="var(--ink)" />
                ))}
                <path
                  d={`M${x(center)} 97l7 14h-14z`}
                  fill="var(--hot)"
                  stroke="#fff"
                />
              </svg>
              <div className="share" aria-hidden="true">
                <i style={{ flexGrow: 1 - onRear }} />
                <i style={{ flexGrow: onRear }} />
              </div>
              <p className="share-text">
                <span>Front {Math.round((1 - onRear) * 100)}%</span>
                <span>Rear {Math.round(onRear * 100)}%</span>
              </p>
            </div>
          );
        })}
      </div>
    </Figure>
  );
}
