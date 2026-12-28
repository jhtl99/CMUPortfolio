import map from "@/assets/projects/fixmyfeed-map.webp";
import {
  ColorFigure,
  DecideFigure,
  LogFigure,
} from "@/components/lesson/fixmyfeedFigures";
import { Lesson, Part } from "@/components/lesson/Lesson";

export default function FixMyFeed() {
  return (
    <Lesson id="fixmyfeed" title="FixMyFeed">
      <Part notes={<p>YHack finalist in four of six tracks, March 2026.</p>}>
        <h1>A feed that runs out of color</h1>
        <p className="lead">
          FixMyFeed is a Chrome extension for TikTok and Instagram Reels. It
          skips videos you said you don’t want, and the more you watch, the
          grayer the page gets.
        </p>
      </Part>

      <Part id="why">
        <h2>Why I built this</h2>
        <p className="lead">
          I spend a lot less time on social media than my teammates did, and I
          think it’s because I keep my phone in grayscale. We wanted to see what
          would happen if the feed itself worked that way.
        </p>
      </Part>

      <Part
        id="color"
        notes={
          <p>
            Running out doesn’t stop the feed. It just makes it easier to notice
            you’ve been scrolling for a while.
          </p>
        }
      >
        <h2>Color is a budget</h2>
        <p>
          Bright colors help keep people scrolling. FixMyFeed treats color as
          something you spend. Every video you stay on uses a credit, and the
          page fades toward gray as the credits run down.
        </p>
        <ColorFigure />
      </Part>

      <Part
        id="decide"
        notes={
          <>
            <p>
              These clips are made up, for someone who likes coding and tennis.
            </p>
            <p>Parents can set the lists and lock them with a PIN.</p>
          </>
        }
      >
        <h2>Three possible answers</h2>
        <p>
          You list what you’re interested in and what you want to avoid. As each
          video comes up, the extension sends its text to a language model,
          which answers with skip, wait or like.
        </p>
        <DecideFigure />
      </Part>

      <Part
        id="log"
        notes={
          <p>
            Keeping the first answer to a single word is part of what makes it
            quick.
          </p>
        }
      >
        <h2>Answer now, think later</h2>
        <p>
          The decision has to be fast, because someone is waiting for the video.
          Working out what the video was really about can take longer. So we
          split them up, and the slower analysis runs in the background.
        </p>
        <LogFigure />
      </Part>

      <Part
        id="map"
        notes={
          <p>
            Green topics were liked, yellow ones were left to play and red ones
            were skipped.
          </p>
        }
      >
        <h2>Seeing your own habits</h2>
        <p>
          The background analysis feeds a dashboard. This map shows the topics
          that came up most, and a separate model turns the history into short
          written advice.
        </p>
        <img
          src={map}
          alt="A dark map of topic bubbles. Humor and entertainment are the largest red ones, with green topics like technology and software engineering around them"
          loading="lazy"
        />
      </Part>

      <Part
        id="hard"
        notes={
          <p>
            Chrome puts an extension’s background code to sleep when it’s idle,
            so the first message after a pause can get lost.
          </p>
        }
      >
        <h2>The fiddly parts</h2>
        <p>
          We were changing sites we don’t control, so there were a lot of edge
          cases. Skipping a video sometimes didn’t register, which left the
          cover stuck on screen. We added retries with a pause between them, and
          a fallback for when the extension couldn’t be reached.
        </p>
      </Part>

      <Part>
        <p className="credit">
          Built at YHack in March 2026 with React, TypeScript, FastAPI and
          Supabase.
        </p>
      </Part>
    </Lesson>
  );
}
