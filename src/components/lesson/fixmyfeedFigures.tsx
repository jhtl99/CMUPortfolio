import { Figure } from "./Lesson";
import { useLoop } from "./useLoop";

// Made-up clips for someone who likes coding and tennis, and avoids gossip.
const clips = [
  { text: "How hash maps work", verdict: "Like" },
  { text: "Celebrity feud explained", verdict: "Skip" },
  { text: "Sunset over the harbor", verdict: "Wait" },
  { text: "Fix your tennis serve", verdict: "Like" },
  { text: "You won’t believe what she said", verdict: "Skip" },
  { text: "Making fresh pasta", verdict: "Wait" },
];

export function DecideFigure() {
  // Each clip is hidden while it is checked, then gets a verdict.
  const loop = useLoop(clips.length * 2 + 3, 850);
  const clip = Math.min(clips.length - 1, Math.floor(loop.frame / 2));
  const checking = loop.frame < clips.length * 2 && loop.frame % 2 === 0;
  return (
    <Figure
      loop={loop}
      label="Six made-up clips are checked one at a time. Coding and tennis are liked, gossip is skipped, and clips that match neither are left to watch."
      caption={
        <>
          <strong>{checking ? "Checking." : `${clips[clip].verdict}.`}</strong>{" "}
          {checking
            ? "The screen stays covered until there is an answer."
            : {
                Like: "It matches an interest, so it stays and gets a like.",
                Skip: "It matches something to avoid, so the feed scrolls on.",
                Wait: "It isn’t a clear match, so it plays without a like.",
              }[clips[clip].verdict]}
        </>
      }
    >
      <ol className="clips">
        {clips.map(({ text, verdict }, i) => {
          const known = i < clip || (i === clip && !checking);
          return (
            <li
              key={text}
              className={
                i === clip && checking
                  ? "checking"
                  : known
                    ? verdict.toLowerCase()
                    : "ahead"
              }
            >
              <span>{text}</span>
              <b>{known ? verdict : i === clip ? "Checking" : ""}</b>
            </li>
          );
        })}
      </ol>
    </Figure>
  );
}

// True means the clip was watched, which spends a credit.
const watched = [
  true,
  true,
  false,
  true,
  true,
  false,
  true,
  true,
  false,
  true,
  true,
];
const budget = watched.filter(Boolean).length;

export function ColorFigure() {
  const loop = useLoop(watched.length + 6, 650, 6);
  const seen = Math.min(loop.frame, watched.length);
  const spent = watched.slice(0, seen).filter(Boolean).length;
  const left = budget - spent;
  const skipped = seen > 0 && !watched[seen - 1];
  return (
    <Figure
      loop={loop}
      label="A colorful scene fades to gray as videos are watched. Each watched video spends one color credit. Skipped videos cost nothing."
      caption={
        <>
          <strong>
            {left} of {budget} color credits left.
          </strong>{" "}
          {left === 0
            ? "The feed still works, but it’s a lot less tempting."
            : skipped
              ? "That one was skipped, so it cost nothing."
              : seen
                ? "Watching one costs a credit."
                : "The feed starts in full color."}
        </>
      }
    >
      <div className="fade">
        <svg
          viewBox="0 0 320 200"
          aria-hidden="true"
          style={{ filter: `grayscale(${1 - left / budget})` }}
        >
          <path d="M0 0H320V200H0Z" fill="#35b4f0" />
          <circle cx={238} cy={62} r={30} fill="#ffd21f" />
          <path d="M0 132Q70 70 150 122T320 100V200H0Z" fill="#7a3ff2" />
          <path d="M0 160Q90 112 190 152T320 142V200H0Z" fill="#ff4f8b" />
          <path d="M0 184Q110 150 220 178T320 172V200H0Z" fill="#17b978" />
        </svg>
        <div className="credits">
          {Array.from({ length: budget }, (_, i) => (
            <i key={i} className={i < left ? "again" : ""} />
          ))}
        </div>
      </div>
    </Figure>
  );
}

const topics = ["software", "celebrity", "scenery", "sports"];

export function LogFigure() {
  // A clip arrives every 3 ticks. Its details take 5 more to come back.
  const loop = useLoop(20, 600, 11);
  return (
    <Figure
      loop={loop}
      label="Four clips are logged as soon as they are decided. A slower analysis fills in each topic a few moments later, without holding up the feed."
      caption="Each clip is logged right away. The topic is filled in once the slower analysis finishes."
    >
      <table className="manifest log">
        <thead>
          <tr>
            <th scope="col">Clip</th>
            <th scope="col">Decision</th>
            <th scope="col">Topic</th>
          </tr>
        </thead>
        <tbody>
          {topics.map((topic, i) => {
            const age = loop.frame - i * 3;
            return (
              <tr key={topic} className={age < 0 ? "pending" : "read"}>
                <th scope="row">{i + 1}</th>
                <td>{clips[i].verdict}</td>
                <td>{age >= 5 ? <mark>{topic}</mark> : "Working on it"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Figure>
  );
}
