import { Bars, Lesson, Part } from "@/components/lesson/Lesson";
import {
  CacheFigure,
  FusionFigure,
  MergeExample,
  RecomputeFigure,
  SplitFigure,
} from "@/components/lesson/needleFigures";

export default function Needle() {
  return (
    <Lesson id="needle" title="Faster LLM decoding in Needle">
      <Part
        notes={
          <>
            <p>
              Needle is the small deep learning library that students build in
              Deep Learning Systems at CMU. We added this on top of it.
            </p>
            <p>
              Think of a key as the label on a folder, and a value as what is
              inside.
            </p>
          </>
        }
      >
        <h1>How a cache makes a language model write faster</h1>
        <p className="lead">
          A language model writes one token at a time. To pick the next one, it
          compares a <mark>query</mark> for the newest token with a{" "}
          <mark>key</mark> for every token so far, then blends their{" "}
          <mark>values</mark>. A token never sees the ones that come after it,
          so its key and value never change.
        </p>
      </Part>

      <Part id="why">
        <h2>Why I built this</h2>
        <p className="lead">
          Chatbots feel instant, but there is a lot of work behind every word. I
          wanted to understand where that speed comes from by working on it
          directly, from the cache down to the GPU kernel, and then see how it
          held up against the libraries people actually use.
        </p>
      </Part>

      <Part
        id="recompute"
        notes={
          <>
            <p>A token is a word or a piece of one. Here each word is one.</p>
            <p>
              The triangle grows with the square of the length. The diagonal
              grows in a straight line.
            </p>
          </>
        }
      >
        <h2>The wasted work</h2>
        <p>
          Our starting point ran the whole sentence through the model for every
          new token and kept only the last output. Saving each key and value the
          first time removes the repeats.
        </p>
        <RecomputeFigure />
      </Part>

      <Part
        id="cache"
        notes={
          <>
            <p>
              Easy bug to write: the next attention head starts a full{" "}
              <em>capacity</em> away in memory. Jump by the valid length and you
              read another head’s data.
            </p>
            <p>
              We put NaNs in the unused slots during testing. If one ever
              reached the output, we would know.
            </p>
          </>
        }
      >
        <h2>Where the keys and values live</h2>
        <p>
          Each layer reserves its memory up front, and a counter called the
          valid length marks where the real data ends. A new token writes one
          slot in each row. Our kernels then read everything up to the counter
          in place, without copying it.
        </p>
        <CacheFigure />
      </Part>

      <Part
        id="fusion"
        notes={
          <>
            <p>
              When a larger score shows up, the kernel scales down everything it
              has added so far. That is why the running totals can drop.
            </p>
            <p>The scores and values here are made up to show the idea.</p>
          </>
        }
      >
        <h2>Three trips become one</h2>
        <p>
          With the cache in place, each token still has to scan the whole
          history. The original code did this in stages. It scored every key,
          turned the scores into weights, then blended the values, and wrote
          results to memory in between. Our CUDA kernel does all of it in one
          pass by keeping three running results.
        </p>
        <FusionFigure />
      </Part>

      <Part
        id="split"
        notes={
          <>
            <p>
              With eight heads and sixteen chunks each, one step launches 128
              GPU thread blocks where there used to be eight.
            </p>
            <p>
              This follows the Flash-Decoding idea by Tri Dao and coauthors,
              adapted to Needle’s memory layout.
            </p>
          </>
        }
      >
        <h2>Many readers, one answer</h2>
        <p>
          One token gives a GPU very little to do in parallel, so much of it
          sits idle. Splitting the history into chunks gives more of the chip
          something to read at once.
        </p>
        <SplitFigure />
        <p>
          The merge needs care. Each chunk measures its weights against its own
          largest score, so the chunk answers can’t simply be averaged. We
          rescale each one to the largest score overall first.
        </p>
        <MergeExample />
      </Part>

      <Part
        id="results"
        notes={
          <>
            <p>
              One step of a one-layer Transformer at 4,096 tokens, batch size 1,
              on an NVIDIA B200. Medians of 30 runs.
            </p>
            <p>
              In this full step, splitting and not splitting came out about
              even, because the rest of the layer takes time too.
            </p>
          </>
        }
      >
        <h2>Time to write one more token</h2>
        <Bars
          max={744.58}
          unit="ms"
          rows={[
            { name: "Recompute everything", value: 744.58, quiet: true },
            { name: "Add the cache", value: 15.35 },
            { name: "Cache and fused kernel", value: 10.15 },
          ]}
        />
        <p>
          The cache alone made a step 48 times faster. Fusing the kernel made it
          about 1.5 times faster again.
        </p>
      </Part>

      <Part
        id="comparison"
        notes={
          <>
            <p>
              Attention only, at 4,096 tokens on an NVIDIA A10. We called the
              decode operators from SGLang 0.4.5 and vLLM 0.8.5 directly, so
              this does not compare the full serving systems.
            </p>
            <p>
              At batch 8, sixteen splits were slower than eight. The GPU already
              had enough to do.
            </p>
          </>
        }
      >
        <h2>Against SGLang and vLLM</h2>
        <div className="pair">
          <div>
            <h3>Batch size 1</h3>
            <Bars
              max={839.03}
              unit="µs"
              rows={[
                { name: "Needle, no split", value: 839.03 },
                { name: "Needle, 8 splits", value: 113.3 },
                { name: "Needle, 16 splits", value: 64.77 },
                { name: "vLLM", value: 48.98, quiet: true },
                { name: "SGLang", value: 44.03, quiet: true },
              ]}
            />
          </div>
          <div>
            <h3>Batch size 8</h3>
            <Bars
              max={896.4}
              unit="µs"
              rows={[
                { name: "Needle, no split", value: 896.4 },
                { name: "Needle, 8 splits", value: 273.27 },
                { name: "Needle, 16 splits", value: 295.33 },
                { name: "vLLM", value: 297.56, quiet: true },
                { name: "SGLang", value: 292.19, quiet: true },
              ]}
            />
          </div>
        </div>
        <p>
          Splitting made our kernel 13 times faster at batch size 1, though both
          libraries still beat it there. At batch size 8, eight splits put
          Needle slightly ahead of both. Profiling at batch size 1 showed our
          kernel running more than twice as many instructions as either one.
          That extra work is the likeliest reason it trails.
        </p>
      </Part>

      <Part>
        <p className="credit">
          Built with Jerry Liang and Julie Park for Deep Learning Systems at
          CMU, Fall 2026.
        </p>
      </Part>
    </Lesson>
  );
}
