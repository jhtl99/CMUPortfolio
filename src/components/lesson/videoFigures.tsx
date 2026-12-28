import { Figure } from "./Lesson";
import { useLoop } from "./useLoop";

const length = 18;
const knife = 6;

export function WindowFigure() {
  const loop = useLoop(length + 12, 330, length + 4);
  const now = Math.min(loop.frame, length - 1);
  const asked = loop.frame >= length + 1;
  const row = (keeps: boolean) =>
    Array.from({ length }, (_, i) => {
      if (i > now) return <i key={i} />;
      if (keeps && i === knife) return <i key={i} className="again" />;
      if (i > now - 4) return <i key={i} className="kept" />;
      return <i key={i} className="gone" />;
    });
  return (
    <Figure
      loop={loop}
      label="A video plays past. The first model only sees the latest four frames and answers kitchen sink, which is wrong. The second also kept a note about the knife and answers chopping board, which is right."
      caption={
        asked ? (
          <>
            <strong>“Where did I put the black knife?”</strong> The answer left
            the screen a while ago.
          </>
        ) : now < knife ? (
          "The video streams in. The model can hold only a few frames."
        ) : (
          "The knife was put down, and the video moved on."
        )
      }
    >
      <div className="stream">
        <div>
          <h3>Latest frames only</h3>
          <div>{row(false)}</div>
          <p>{asked ? <>Kitchen sink. <strong>Wrong</strong></> : "Watching"}</p>
        </div>
        <div>
          <h3>Latest frames and a memory</h3>
          <div>{row(true)}</div>
          <p>
            {asked ? (
              <>
                Chopping board. <strong>Right</strong>
              </>
            ) : now >= knife ? (
              "Noted: picks up knife from cutting board"
            ) : (
              "Watching"
            )}
          </p>
        </div>
      </div>
    </Figure>
  );
}

// Real events from one 16-second window, quoted from our report.
const events = [
  { at: 4, time: "308.5 s", what: "Opens refrigerator door", from: "closed", to: "open" },
  { at: 6, time: "310.5 s", what: "Removes wrapped package", from: "drawer", to: "in hand" },
  { at: 10, time: "314.5 s", what: "Closes refrigerator door", from: "open", to: "closed" },
];
const bank = [1, 8, 13];

export function TracksFigure() {
  const loop = useLoop(16 + 8, 420);
  const now = loop.frame;
  return (
    <Figure
      loop={loop}
      label="A 16-second window is scanned. Three events that change something are written to a log. Three other frames are kept as pictures because the log does not explain them."
      caption="Navy frames anchor an event in the log. Yellow frames are kept as pictures. The rest are dropped."
    >
      <div className="tracks">
        <div className="window">
          {Array.from({ length: 16 }, (_, i) => (
            <i
              key={i}
              className={
                i === now
                  ? "now"
                  : i > now
                    ? ""
                    : events.some((event) => event.at === i)
                      ? "kept"
                      : bank.includes(i)
                        ? "again"
                        : "gone"
              }
            />
          ))}
        </div>
        <table>
          <tbody>
            {events.map((event) => (
              <tr key={event.at} className={now > event.at ? "" : "pending"}>
                <td>{event.time}</td>
                <th scope="row">{event.what}</th>
                <td>
                  {event.from} to <strong>{event.to}</strong>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Figure>
  );
}
