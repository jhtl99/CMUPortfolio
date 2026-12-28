import { Figure } from "./Lesson";
import { useLoop } from "./useLoop";

const words = ["The", "cat", "sat", "on", "the", "big", "mat"];

// One frame per key computed, a short rest after each token, then a long hold.
const passes: { token: number; sweep: number }[] = [];
for (let token = 0; token < words.length; token++)
  for (let sweep = 0; sweep < token + 4; sweep++)
    passes.push({ token, sweep });
for (let i = 0; i < 16; i++) passes.push({ token: 6, sweep: 9 });

export function RecomputeFigure() {
  const loop = useLoop(passes.length, 170);
  const { token, sweep } = passes[loop.frame];
  const slow = (token * (token + 1)) / 2 + Math.min(sweep, token) + 1;

  function grid(paint: (row: number, column: number) => string) {
    return (
      <div className="tri">
        {words.map((word, i) => (
          <em key={i}>{word}</em>
        ))}
        {Array.from({ length: 49 }, (_, n) => (
          <i key={n} className={paint(Math.floor(n / 7), n % 7)} />
        ))}
      </div>
    );
  }

  return (
    <Figure
      loop={loop}
      label="Two grids. Without a cache, each new token recomputes every earlier token and fills a triangle of 28 cells. With a cache, only the 7 cells on the diagonal are computed."
      caption="Each row is one new token. Red is being computed now, and yellow is work done again."
    >
      <div className="pair">
        <div>
          {grid((row, column) => {
            if (column > row || row > token) return "";
            if (row === token && column > sweep) return "";
            if (row === token && column === sweep) return "now";
            return column < row ? "again" : "kept";
          })}
          <p>
            <strong>Without a cache.</strong> {slow} computed
          </p>
        </div>
        <div>
          {grid((row, column) => {
            if (column !== row || row > token) return "";
            return row === token && sweep < 2 ? "now" : "kept";
          })}
          <p>
            <strong>With a cache.</strong> {token + 1} computed
          </p>
        </div>
      </div>
    </Figure>
  );
}

const capacity = 8;

export function CacheFigure() {
  // Each token writes its row, then the query reads every valid row.
  const loop = useLoop(6 * 3 + 2, 620);
  const token = Math.min(5, Math.floor(loop.frame / 3));
  const phase = loop.frame >= 18 ? 2 : loop.frame % 3;
  const action = [
    `Write position ${token + 1}`,
    `Read positions 1 to ${token + 1}`,
    "Ready for the next token",
  ][phase];
  return (
    <Figure
      loop={loop}
      label="Two rows of eight slots hold keys and values. Each new token fills one slot in each row, then the query reads all the filled slots. Slots past the valid length stay unused."
      caption={
        <>
          <strong>{action}.</strong> Valid length {token + 1}, capacity{" "}
          {capacity}.
        </>
      }
    >
      <div className="slots">
        {["Keys", "Values"].map((name) => (
          <div key={name}>
            <span>{name}</span>
            {Array.from({ length: capacity }, (_, i) => {
              const used = i <= token;
              const state = !used
                ? "unused"
                : phase === 1
                  ? "again"
                  : phase === 0 && i === token
                    ? "now"
                    : "kept";
              return (
                <i key={i} className={state}>
                  {used ? name[0] + (i + 1) : ""}
                </i>
              );
            })}
          </div>
        ))}
      </div>
    </Figure>
  );
}

const scores = [1.2, 0.4, 2.1, 0.3, 1.7, 2.6, 0.9, 1.5];
const values = [3, 1, 4, 1, 5, 9, 2, 6];

type Partial = { max: number; total: number; mixed: number };
// The online softmax. Totals are kept relative to the largest score so far.
function read(from: number, to: number): Partial {
  let max = -Infinity;
  let total = 0;
  let mixed = 0;
  for (let i = from; i < to; i++) {
    if (scores[i] > max) {
      const rescale = Math.exp(max - scores[i]);
      total *= rescale;
      mixed *= rescale;
      max = scores[i];
    }
    const weight = Math.exp(scores[i] - max);
    total += weight;
    mixed += weight * values[i];
  }
  return { max, total, mixed };
}
const full = read(0, 8);

export function FusionFigure() {
  const loop = useLoop(24 + 8, 230);
  const frame = Math.min(loop.frame, 25);
  const seen = Math.min(frame, 8);
  const running = read(0, seen);
  const stage = (row: number, column: number) => {
    const at = row * 8 + column;
    return at < frame - 1 ? "kept" : at === frame - 1 ? "now" : "";
  };
  return (
    <Figure
      loop={loop}
      label="On the left, three separate passes compute scores, softmax and the weighted sum. On the right, one pass computes the same answer in a third of the steps while tracking three running numbers."
      caption="Both sides move at one token per tick. The left side reads the row three times to reach the same answer."
    >
      <div className="pair">
        <div>
          <h3>Three passes</h3>
          {["Score", "Softmax", "Weighted sum"].map((name, row) => (
            <div key={name} className="lane">
              <span>{name}</span>
              <div>
                {scores.map((_, i) => (
                  <i key={i} className={stage(row, i)} />
                ))}
              </div>
            </div>
          ))}
          <p>
            Answer{" "}
            <strong>
              {frame >= 24 ? (full.mixed / full.total).toFixed(2) : "not yet"}
            </strong>
          </p>
        </div>
        <div>
          <h3>One fused pass</h3>
          <div className="lane">
            <span>All three at once</span>
            <div>
              {scores.map((_, i) => (
                <i
                  key={i}
                  className={
                    i < seen - 1 || (frame > 8 && i < 8)
                      ? "kept"
                      : i === seen - 1
                        ? "now"
                        : ""
                  }
                />
              ))}
            </div>
          </div>
          <table>
            <tbody>
              <tr>
                <th>Largest score so far</th>
                <td>{seen ? running.max.toFixed(2) : "–"}</td>
              </tr>
              <tr>
                <th>Running total of weights</th>
                <td>{seen ? running.total.toFixed(2) : "–"}</td>
              </tr>
              <tr>
                <th>Running sum of values</th>
                <td>{seen ? running.mixed.toFixed(2) : "–"}</td>
              </tr>
            </tbody>
          </table>
          <p>
            Answer{" "}
            <strong>
              {frame >= 8 ? (full.mixed / full.total).toFixed(2) : "not yet"}
            </strong>
          </p>
        </div>
      </div>
    </Figure>
  );
}

export function SplitFigure() {
  const loop = useLoop(16 + 8, 260);
  const tick = Math.min(loop.frame, 16);
  const finished = loop.frame > 16;
  const merged = tick >= 5;
  return (
    <Figure
      loop={loop}
      label="One reader takes 16 ticks to scan 16 tokens. Four readers scan four tokens each in 4 ticks, then one more tick merges their results."
      caption={
        <>
          <strong>Tick {tick}.</strong>{" "}
          {tick < 4
            ? "Four readers cover four times as much history."
            : tick === 4
              ? "Every chunk is read. Next comes the merge."
              : tick < 16
                ? "The split version is done. The single reader is still going."
                : "Both are done, with the same answer."}
        </>
      }
    >
      <div className="split">
        <span>One reader</span>
        <div className="split-row">
          {Array.from({ length: 16 }, (_, i) => (
            <i
              key={i}
              className={finished || i < tick - 1 ? "kept" : i === tick - 1 ? "now" : ""}
            />
          ))}
        </div>
        <b className={tick >= 16 ? "done" : ""}>
          {tick >= 16 ? "Done" : "Reading"}
        </b>
        <span>Four readers</span>
        <div className="split-row chunks">
          {Array.from({ length: 16 }, (_, i) => (
            <i
              key={i}
              className={
                i % 4 < tick - 1 || tick > 4
                  ? "kept"
                  : i % 4 === tick - 1
                    ? "now"
                    : ""
              }
            />
          ))}
        </div>
        <b className={merged ? "done" : ""}>
          {merged ? "Merged" : "Reading"}
        </b>
      </div>
    </Figure>
  );
}

export function MergeExample() {
  const [a, b] = [read(0, 4), read(4, 8)];
  const max = Math.max(a.max, b.max);
  const answer = (part: Partial) => part.mixed / part.total;
  const [scaleA, scaleB] = [a, b].map((part) => Math.exp(part.max - max));
  const merged =
    (scaleA * a.mixed + scaleB * b.mixed) /
    (scaleA * a.total + scaleB * b.total);
  return (
    <table className="worked">
      <caption>The same eight scores from the last figure, cut in half</caption>
      <thead>
        <tr>
          <th scope="col">Chunk</th>
          <th scope="col">Largest score</th>
          <th scope="col">Its own answer</th>
          <th scope="col">Rescale by</th>
        </tr>
      </thead>
      <tbody>
        {[a, b].map((part, i) => (
          <tr key={i}>
            <th scope="row">{i ? "Second half" : "First half"}</th>
            <td>{part.max.toFixed(2)}</td>
            <td>{answer(part).toFixed(2)}</td>
            <td>{[scaleA, scaleB][i].toFixed(2)}</td>
          </tr>
        ))}
        <tr>
          <th scope="row" colSpan={2}>
            Averaging the two answers
          </th>
          <td>{((answer(a) + answer(b)) / 2).toFixed(2)}</td>
          <td>Wrong</td>
        </tr>
        <tr className="right">
          <th scope="row" colSpan={2}>
            Rescaling, then merging
          </th>
          <td>{merged.toFixed(2)}</td>
          <td>Matches {answer(full).toFixed(2)}</td>
        </tr>
      </tbody>
    </table>
  );
}
