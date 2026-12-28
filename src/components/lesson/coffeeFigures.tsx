import { Figure } from "./Lesson";
import { useLoop } from "./useLoop";

// One tick of work needs a page. Fetching a page takes four ticks.
const alone = "wwwwrwwwwrwwwwrwwwwr";
const ahead = "wwwwrrrr";

export function WaitFigure() {
  const loop = useLoop(alone.length + 6, 330);
  const now = Math.min(loop.frame, alone.length - 1);
  const lane = (plan: string) => (
    <div className="wait-row">
      {Array.from({ length: alone.length }, (_, i) => (
        <i
          key={i}
          className={
            i > now || !plan[i] ? "" : plan[i] === "r" ? "kept" : "again"
          }
        />
      ))}
    </div>
  );
  const finished = (plan: string) => now >= plan.length - 1;
  return (
    <Figure
      loop={loop}
      label="Without fetching ahead, a program waits four ticks before each of its four steps and takes 20 ticks. With fetching ahead, it waits once and finishes in 8."
      caption="Navy is the program running, and yellow is the program waiting for memory."
    >
      <div className="stream">
        <div>
          <h3>Fetch each page when it’s needed</h3>
          {lane(alone)}
          <p>{finished(alone) ? "Done in 20 ticks" : "Working"}</p>
        </div>
        <div>
          <h3>Fetch the next pages early</h3>
          {lane(ahead)}
          <p>{finished(ahead) ? "Done in 8 ticks" : "Working"}</p>
        </div>
      </div>
    </Figure>
  );
}

const pages = 32;
const steps = 14;
function walk(start: number, jumps: number[]) {
  const path = [start];
  for (let i = 0; i < steps; i++)
    path.push(path[i] + jumps[i % jumps.length]);
  return path;
}
const regular = walk(1, [2]);
const irregular = walk(2, [5, -2, 7, -4]);

// Guess the page after step `i`, or -1 when there is nothing to go on yet.
const repeatLast = (path: number[], i: number) =>
  i < 1 ? -1 : path[i] + (path[i] - path[i - 1]);
const repeatPattern = (path: number[], i: number) =>
  i < 4 ? -1 : path[i] + (path[i - 3] - path[i - 4]);

const rows = [
  { name: "Even steps, simple rule", path: regular, guess: repeatLast },
  { name: "Uneven jumps, simple rule", path: irregular, guess: repeatLast },
  {
    name: "Uneven jumps, learned pattern",
    path: irregular,
    guess: repeatPattern,
  },
];

export function PatternFigure() {
  const loop = useLoop(steps + 6, 750);
  const step = Math.min(loop.frame, steps - 1);
  return (
    <Figure
      loop={loop}
      label="Three strips of memory pages. A simple rule that repeats the last jump predicts even steps well and uneven jumps badly. A learned pattern predicts the uneven jumps once it has seen them repeat."
      caption="Red is the page in use, and yellow is the guess for the next one."
    >
      <div className="stream patterns">
        {rows.map(({ name, path, guess }) => {
          const next = guess(path, step);
          let right = 0;
          let tried = 0;
          for (let i = 0; i < step; i++) {
            const guessed = guess(path, i);
            if (guessed < 0) continue;
            tried++;
            if (guessed === path[i + 1]) right++;
          }
          return (
            <div key={name}>
              <h3>{name}</h3>
              <div>
                {Array.from({ length: pages }, (_, i) => (
                  <i
                    key={i}
                    className={
                      i === path[step] ? "now" : i === next ? "again" : ""
                    }
                  />
                ))}
              </div>
              <p>{tried ? `${right} of ${tried} guesses right` : "Watching"}</p>
            </div>
          );
        })}
      </div>
    </Figure>
  );
}

const start = 10;
const actual = [2, 1, 3, 2];
const guessed = [2, 2, 3, 2];

export function DriftExample() {
  const land = (jumps: number[], i: number) =>
    jumps.slice(0, i + 1).reduce((sum, jump) => sum + jump, start);
  return (
    <table className="worked results">
      <caption>Starting from page {start}</caption>
      <thead>
        <tr>
          <th scope="col">Step</th>
          <th scope="col">Real jump</th>
          <th scope="col">Guess</th>
          <th scope="col">Real page</th>
          <th scope="col">Fetched</th>
        </tr>
      </thead>
      <tbody>
        {actual.map((jump, i) => (
          <tr
            key={i}
            className={jump === guessed[i] ? undefined : "missed"}
          >
            <th scope="row">{i + 1}</th>
            <td>+{jump}</td>
            <td>+{guessed[i]}</td>
            <td>{land(actual, i)}</td>
            <td>{land(guessed, i)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
