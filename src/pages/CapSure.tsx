import app from "@/assets/projects/capsure-app.webp";
import cad from "@/assets/projects/capsure-cad.webp";
import cap from "@/assets/projects/capsure-cap.webp";
import inside from "@/assets/projects/capsure-inside.webp";
import { QueueFigure, RingFigure } from "@/components/lesson/capsureFigures";
import { Lesson, Part } from "@/components/lesson/Lesson";

const results = [
  ["Battery life", "90 min", "8 hours or more"],
  ["Added weight", "100 g or less", "94 g"],
  ["Clips saved over 100 button presses", "Over 99%", "100%"],
  ["Peak temperature over 90 min", "Under 40 °C", "37 °C"],
  ["Time to send a clip to the phone", "Under 60 s", "About 80 s"],
];

export default function CapSure() {
  return (
    <Lesson id="capsure" title="CapSure">
      <Part
        notes={
          <>
            <p>
              The camera faces wherever you look, so it sees the shot the way
              you did.
            </p>
            <p>
              The battery sits at the back, away from the electronics on the
              brim.
            </p>
          </>
        }
      >
        <h1>A cap that saves the shot you just made</h1>
        <p className="lead">
          You never know a pool shot is worth keeping until it’s over. CapSure
          is always recording the last minute, so one press on the brim keeps
          what already happened.
        </p>
        <img
          className="plain"
          src={cap}
          alt="Front and back of a pink baseball cap with a camera, LED, save button and power switch on the brim, and a battery sleeve at the back"
        />
      </Part>

      <Part id="why">
        <h2>Why I built this</h2>
        <p className="lead">
          A lot of moments only seem worth recording after they’ve happened. It
          could be a near miss on the road, something at work you need to
          report, or an idea you said out loud and want to write down later. I
          liked the idea of a camera that stays out of the way and still lets
          you go back.
        </p>
      </Part>

      <Part
        id="ring"
        notes={
          <>
            <p>
              This is called a circular buffer. The space it needs never grows,
              however long you play.
            </p>
            <p>
              The numbers are seconds since recording started. The twelve pieces
              are for illustration.
            </p>
          </>
        }
      >
        <h2>Recording the past</h2>
        <p>
          The cap keeps exactly 60 seconds of video and sound on a memory card.
          Once that space is full, the newest video replaces the oldest.
          Pressing the button stops those 60 seconds from being overwritten.
        </p>
        <RingFigure />
      </Part>

      <Part
        id="queue"
        notes={
          <>
            <p>
              Higher resolutions were too much for the card. Writes failed and
              footage was lost, so we settled on 640 × 480 at 24 frames per
              second.
            </p>
            <p>The timing in this figure is simplified.</p>
          </>
        }
      >
        <h2>The camera never waits</h2>
        <p>
          Frames arrive at a steady pace, but a memory card sometimes pauses
          while it writes. The cap’s ESP32-S3 chip holds frames in a queue until
          the card catches up. A queue can absorb short pauses, but it can’t
          help if the card is too slow all the time.
        </p>
        <QueueFigure />
      </Part>

      <Part
        id="phone"
        notes={
          <p>
            Pool table detection decides when to record, and the red LED tells
            people nearby that the camera is on.
          </p>
        }
      >
        <h2>From the cap to your phone</h2>
        <p>
          The cap makes its own Wi-Fi network, so it works anywhere. The app
          downloads a clip, plays it back frame by frame and analyzes the shot
          on the phone.
        </p>
        <div className="photos">
          <figure>
            <img
              src={app}
              alt="The app playing back a pool shot, with slow motion and frame-by-frame buttons"
              loading="lazy"
            />
            <figcaption>The app, 48 seconds into a clip</figcaption>
          </figure>
          <div>
            <figure>
              <img
                src={inside}
                alt="The open enclosure showing the microSD card and ESP32-S3 on a breadboard"
                loading="lazy"
              />
              <figcaption>Inside the box on the brim</figcaption>
            </figure>
            <figure>
              <img
                src={cad}
                alt="3D models of the enclosure, lid, battery sleeve and clips"
                loading="lazy"
              />
              <figcaption>The parts we 3D printed</figcaption>
            </figure>
          </div>
        </div>
      </Part>

      <Part
        id="results"
        notes={
          <p>
            Two things slowed transfers. Clips are large for the cap’s Wi-Fi,
            and the memory card can only be read so fast.
          </p>
        }
      >
        <h2>Did it work?</h2>
        <p>
          We met every target except one. A 25 MB clip took about 80 seconds to
          reach the phone, and we wanted it under 60.
        </p>
        <table className="worked results">
          <thead>
            <tr>
              <th scope="col">Test</th>
              <th scope="col">Target</th>
              <th scope="col">Measured</th>
            </tr>
          </thead>
          <tbody>
            {results.map(([test, target, measured], i) => (
              <tr key={test} className={i === 4 ? "missed" : undefined}>
                <th scope="row">{test}</th>
                <td>{target}</td>
                <td>{measured}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          The biggest lesson was to put the hardware together early and test it
          in real conditions. Next we would design a smaller circuit board and
          speed up transfers.
        </p>
      </Part>

      <Part>
        <p className="credit">
          Built with Clarence Choy and Ankita Kundu for ECE Capstone Design at
          CMU, Fall 2026.
        </p>
      </Part>
    </Lesson>
  );
}
