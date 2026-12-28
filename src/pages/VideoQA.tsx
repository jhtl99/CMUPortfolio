import { Bars, Lesson, Part } from "@/components/lesson/Lesson";
import { TracksFigure, WindowFigure } from "@/components/lesson/videoFigures";

const tasks = [
  { name: "Recalling past events", before: 51.9, after: 57.6 },
  { name: "Naming the next or previous step", before: 58.1, after: 62.2 },
  { name: "Knowing when it can’t answer", before: 52.1, after: 61.3 },
];

export default function VideoQA() {
  return (
    <Lesson id="video-qa" title="Memory for streaming video">
      <Part
        notes={
          <p>
            Think of smart glasses. They see everything once and have no idea
            what you will ask later.
          </p>
        }
      >
        <h1>What should a model remember from a video?</h1>
        <p className="lead">
          A model watching live video can only hold a few frames at a time. Ask
          about something from three minutes ago and it is already gone. We
          compared four ways to decide what is worth keeping.
        </p>
      </Part>

      <Part id="why">
        <h2>Why I built this</h2>
        <p className="lead">
          People remember things as a mix of what they saw and how they would
          describe it. I wanted to investigate whether a model could do the
          same, and whether having both pictures and written notes helps it
          reason about something that already happened.
        </p>
      </Part>

      <Part
        id="window"
        notes={
          <>
            <p>
              This is a real question from our tests, asked 228 seconds in. The
              useful moment came about 40 seconds earlier.
            </p>
            <p>
              Showing only the latest four frames is a strong baseline. Some
              more complex systems score lower.
            </p>
          </>
        }
      >
        <h2>The answer has already gone by</h2>
        <p>
          The model has to choose what to save before it hears the question.
          Anything it drops can’t be recovered.
        </p>
        <WindowFigure />
      </Part>

      <Part
        id="tracks"
        notes={
          <>
            <p>
              The log is good at order and change. Pictures are good at color,
              text and where things sit.
            </p>
            <p>
              The three events are real. The yellow frames are placed to show
              the idea.
            </p>
          </>
        }
      >
        <h2>Two kinds of memory</h2>
        <p>
          Our best approach keeps a written log and a small set of pictures. The
          log records only moments when something changes, like a door opening.
          The pictures are chosen for what the log leaves out, and there are
          never more than 32 of them.
        </p>
        <TracksFigure />
      </Part>

      <Part
        id="results"
        notes={
          <>
            <p>
              Tested on all 631 questions about the past in OVO-Bench. The
              baseline numbers come from the SimpleStream paper, which uses the
              same model.
            </p>
            <p>
              On the 484 questions we never looked at while designing it, the
              average was 57.9%.
            </p>
          </>
        }
      >
        <h2>Did it help?</h2>
        <p>
          Average accuracy rose from 54.0% to 60.3% without training the model.
          Some of that comes from our prompt, which told the model when to say
          it couldn’t answer. Without that task, the gain was 4.9 points.
        </p>
        <div className="tasks">
          {tasks.map((task) => (
            <div key={task.name}>
              <h3>{task.name}</h3>
              <Bars
                max={100}
                unit="%"
                rows={[
                  {
                    name: "Latest frames",
                    value: task.before,
                    shown: task.before.toFixed(1),
                    quiet: true,
                  },
                  {
                    name: "With memory",
                    value: task.after,
                    shown: task.after.toFixed(1),
                  },
                ]}
              />
            </div>
          ))}
        </div>
      </Part>

      <Part
        id="ideas"
        notes={
          <p>
            In one failure, the model described onions as “round food items”.
            When asked about the onion later, it couldn’t find them.
          </p>
        }
      >
        <h2>The other three ideas</h2>
        <p>
          None of these clearly improved accuracy, but each one showed us
          something.
        </p>
        <dl className="ideas">
          <div>
            <dt>Look twice</dt>
            <dd>
              Search memory, work out what is missing, then search again. Adding
              time cues sent the second search to the correct side of the event
              73% of the time, up from 54%. The answers didn’t improve.
            </dd>
          </div>
          <div>
            <dt>Fact-check the notes</dt>
            <dd>
              Compare each note with its frames before saving it. Typical
              prompts shrank from 1,012 to 392 tokens, and accuracy stayed about
              the same on 40 questions.
            </dd>
          </div>
          <div>
            <dt>Follow the conversation</dt>
            <dd>
              Use the last question to guess what to save next. It didn’t
              reliably help, possibly because the next question was rarely about
              the same thing.
            </dd>
          </div>
        </dl>
        <p>
          The main lesson was that memory is only as good as what gets written
          down. If a note is wrong when it’s saved, no clever search fixes it
          later.
        </p>
      </Part>

      <Part>
        <p className="credit">
          Built with Dylan Luo, Andy Liu, Harry Hu and Jerry Liang for
          Multimodal Machine Learning at CMU, Fall 2026.
        </p>
      </Part>
    </Lesson>
  );
}
