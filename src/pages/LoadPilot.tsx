import film from "@/assets/projects/loadpilot.mp4";
import poster from "@/assets/projects/loadpilot-poster.webp";
import two from "@/assets/projects/loadpilot-two.webp";
import { Film } from "@/components/lesson/Film";
import { Lesson, Part } from "@/components/lesson/Lesson";
import {
  BalanceFigure,
  ManifestFigure,
} from "@/components/lesson/loadpilotFigures";

export default function LoadPilot() {
  return (
    <Lesson id="loadpilot" title="LoadPilot">
      <Part
        notes={
          <>
            <p>First place out of 60 teams at Samsara’s 2026 hackathon.</p>
            <p>The shipment in the video is a made-up demo.</p>
          </>
        }
      >
        <h1>Packing a truck straight from its paperwork</h1>
        <p className="lead">
          Give LoadPilot a freight manifest and it works out what is on it, then
          plans where every piece goes in the trailer. You can watch the load go
          in box by box, in 3D.
        </p>
        <Film
          src={film}
          poster={poster}
          label="A narrated 29-second demo of LoadPilot reading a manifest and packing a trailer"
        />
      </Part>

      <Part id="why">
        <h2>Why I built this</h2>
        <p className="lead">
          I’m interested in how software and machine learning can help people in
          the physical world, and loading a truck is a good example. A better
          plan can mean fewer trips and a safer drive. I had been working on
          invoice scanning at Samsara, so I brought that in to read the
          manifests. It makes the tool much more useful, because nobody has to
          type in every item by hand.
        </p>
      </Part>

      <Part
        id="manifest"
        notes={
          <>
            <p>
              This was my part. That summer I was also building invoice scanning
              at Samsara, and the same lessons carried over.
            </p>
            <p>
              CSV files skip the model. They are already structured, so the
              browser reads them directly.
            </p>
          </>
        }
      >
        <h2>Reading the manifest</h2>
        <p>
          Manifests come as PDFs and photos, and every company lays them out
          differently. A small language model reads the page and returns the
          same few fields each time, which are the size, weight and count of
          each item.
        </p>
        <ManifestFigure />
      </Part>

      <Part
        id="balance"
        notes={
          <>
            <p>
              It works like a seesaw. The closer the weight sits to one support,
              the more of it that support carries.
            </p>
            <p>
              These boxes and support positions are simplified to show the idea.
            </p>
          </>
        }
      >
        <h2>Fitting is only half of it</h2>
        <p>
          A load can fit perfectly and still be unsafe to drive. Each axle has a
          weight limit, so where the heavy pieces go matters as much as whether
          they fit.
        </p>
        <BalanceFigure />
        <p>
          Trying every arrangement would take far too long, because the number
          of possible orders explodes with each extra box. LoadPilot uses rules
          of thumb to find a good layout quickly, and checks the center of
          gravity and axle loads as it goes.
        </p>
      </Part>

      <Part
        id="overflow"
        notes={
          <p>
            We also built an NFC reader with its own firmware, so cargo could be
            checked in by tapping a tag.
          </p>
        }
      >
        <h2>When one truck isn’t enough</h2>
        <p>
          If the cargo won’t go in one trailer, LoadPilot adds another and
          splits the load between them by weight. Here it places 244 pieces
          across two trucks.
        </p>
        <img
          className="shot"
          src={two}
          alt="LoadPilot showing 244 of 244 pieces placed across two trailers"
          loading="lazy"
        />
      </Part>

      <Part>
        <p className="credit">
          Built at the Samsara hackathon in July 2026 with React, TypeScript,
          Three.js and FastAPI.
        </p>
      </Part>
    </Lesson>
  );
}
