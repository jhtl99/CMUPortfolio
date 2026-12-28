import {
  DriftExample,
  PatternFigure,
  WaitFigure,
} from "@/components/lesson/coffeeFigures";
import { Lesson, Part } from "@/components/lesson/Lesson";

export default function Coffee() {
  return (
    <Lesson id="coffee" title="Coffee">
      <Part
        notes={
          <p>
            Memory is handed out in fixed-size blocks called pages, usually 4 KB
            each.
          </p>
        }
      >
        <h1>Guessing what a program will need next</h1>
        <p className="lead">
          When a computer runs short on memory, some of a program’s data gets
          moved to slower storage. Getting it back takes a long time. Coffee
          uses machine learning to predict what the program will ask for, so it
          can be fetched early.
        </p>
      </Part>

      <Part id="why">
        <h2>Why I worked on this</h2>
        <p className="lead">
          Prefetching means loading data before a program asks for it, so the
          program doesn’t have to stop and wait. It’s a hard problem, because
          the computer has to guess, and some programs move through memory in
          ways that look almost random. Machine learning is good at finding
          patterns that are hard to write rules for, so I wanted to see what it
          could find here.
        </p>
      </Part>

      <Part
        id="wait"
        notes={
          <p>
            The real gap is much bigger than this. Going to storage can take
            hundreds of times longer than going to memory.
          </p>
        }
      >
        <h2>Why guess at all?</h2>
        <p>
          A program that asks for a missing page has to stop until it arrives.
          If the operating system already fetched that page, the program keeps
          running. This is called prefetching.
        </p>
        <WaitFigure />
      </Part>

      <Part
        id="patterns"
        notes={
          <>
            <p>
              Uneven jumps are common. Following links from one object to
              another can land almost anywhere in memory.
            </p>
            <p>
              The learned row here just spots a repeating cycle. A real model
              has to cope with far messier patterns.
            </p>
          </>
        }
      >
        <h2>Simple rules only go so far</h2>
        <p>
          Many prefetchers look for a steady step and assume it will continue.
          That works well when a program reads data in order. It falls apart
          when the program jumps around, even if those jumps follow a pattern.
        </p>
        <PatternFigure />
        <p>
          We trained two kinds of model on this. An LSTM reads the history in
          order and carries a running summary. An attention model looks back
          over the whole history and picks out the parts that matter.
        </p>
      </Part>

      <Part
        id="jumps"
        notes={
          <p>
            Operating systems shuffle where a program sits in memory each time
            it runs, for security. The distances between pages mostly stay the
            same.
          </p>
        }
      >
        <h2>Predict the jump, not the address</h2>
        <p>
          Exact addresses change every time a program runs, so memorizing them
          is useless. The models predict the size of each jump instead. The
          catch is that jumps add up, so one wrong guess throws off every page
          after it.
        </p>
        <DriftExample />
        <p>
          Three of the four jumps are right, but only one of the four fetched
          pages is.
        </p>
      </Part>

      <Part id="learned">
        <h2>What we learned</h2>
        <p>
          The models helped most on some of the programs with complicated
          patterns. When a program moves in steady steps, a simple rule is
          already hard to beat. That suggests using the two together, with a
          model only where the simple rule struggles.
        </p>
      </Part>

      <Part>
        <p className="credit">
          Research with the UBC Computer Engineering Lab, May to October 2025.
        </p>
      </Part>
    </Lesson>
  );
}
