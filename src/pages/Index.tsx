import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { projects } from "@/components/projectData";
import { ProjectFigure } from "@/components/Projects";

const last = projects.length - 1;
const formatNumber = (value: number) => String(value).padStart(2, "0");
const clamp = (value: number) => Math.max(0, Math.min(last, value));

export default function Index() {
  const viewport = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const seek = useRef<HTMLInputElement>(null);
  const dragging = useRef(false);
  const [active, setActive] = useState(0);

  function jump(index: number) {
    const view = viewport.current;
    view.scrollTo({
      top: (clamp(index) * (view.scrollHeight - view.clientHeight)) / last,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  useLayoutEffect(() => {
    const view = viewport.current;
    const drum = stage.current;
    const slider = seek.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scenes = Array.from(drum.querySelectorAll("article"));
    let current = 0;
    function sync() {
      const fraction =
        view.scrollTop / Math.max(1, view.scrollHeight - view.clientHeight);
      const position = dragging.current
        ? slider.valueAsNumber
        : clamp(fraction * last);
      current = Math.round(position);
      setActive(current);
      if (!dragging.current) slider.value = String(position);
      slider.parentElement.style.setProperty(
        "--pos",
        (position / last) * 100 + "%",
      );
      // A 60° rotation joins the adjacent edges of two equal-height faces.
      const radius = (view.clientHeight * Math.sqrt(3)) / 2;
      scenes.forEach((scene, index) => {
        const delta = index - position;
        const visible = reduced.matches
          ? index === current
          : Math.abs(delta) < 1;
        scene.inert = index !== current;
        scene.style.visibility = visible ? "visible" : "hidden";
        scene.style.transform = reduced.matches
          ? "none"
          : `translateZ(-${radius}px) rotateX(${-delta * 60}deg) translateZ(${radius}px)`;
      });
    }
    function keydown(event: KeyboardEvent) {
      if (
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        (event.target instanceof HTMLInputElement && event.target !== slider)
      )
        return;
      const targets: Record<string, number> = {
        ArrowUp: current - 1,
        ArrowDown: current + 1,
        ArrowLeft: current - 1,
        ArrowRight: current + 1,
        PageUp: current - 1,
        PageDown: current + 1,
        Home: 0,
        End: last,
      };
      if (!(event.key in targets)) return;
      event.preventDefault();
      const scene = scenes[current];
      if (
        event.target !== slider &&
        ((event.key === "ArrowDown" &&
          scene.scrollTop + scene.clientHeight < scene.scrollHeight - 1) ||
          (event.key === "ArrowUp" && scene.scrollTop > 0))
      ) {
        scene.scrollBy(0, event.key === "ArrowDown" ? 70 : -70);
        return;
      }
      jump(targets[event.key]);
    }
    const observer = new ResizeObserver(() => {
      drum.style.perspective = Math.max(950, view.clientHeight * 2) + "px";
      if (!dragging.current)
        view.scrollTop =
          (current * (view.scrollHeight - view.clientHeight)) / last;
      sync();
    });
    // Coming back from a project page returns to that project.
    const start = projects.findIndex(
      (project) => project.page && location.hash === `#${project.page}`,
    );
    if (start > 0)
      view.scrollTop = (start * (view.scrollHeight - view.clientHeight)) / last;
    observer.observe(view);
    view.addEventListener("scroll", sync);
    reduced.addEventListener("change", sync);
    window.addEventListener("keydown", keydown);
    sync();
    return () => {
      observer.disconnect();
      view.removeEventListener("scroll", sync);
      reduced.removeEventListener("change", sync);
      window.removeEventListener("keydown", keydown);
    };
  }, []);

  function release() {
    if (!dragging.current) return;
    dragging.current = false;
    const target = Math.round(seek.current.valueAsNumber);
    viewport.current.style.scrollSnapType = "";
    jump(target);
  }

  return (
    <div id="shell" style={{ "--count": projects.length } as CSSProperties}>
      <header>
        <strong>Jayden Lin</strong>
        <span>ECE + AI at Carnegie Mellon</span>
        <div className="byline">
          <a href="https://github.com/jhtl99" target="_blank" rel="noopener">
            GitHub ↗
          </a>
          <a
            href="https://linkedin.com/in/jaydenlin0"
            target="_blank"
            rel="noopener"
          >
            LinkedIn ↗
          </a>
          <a href="mailto:jaydenl@andrew.cmu.edu">Email ↗</a>
        </div>
      </header>
      <main
        ref={viewport}
        id="viewport"
        tabIndex={0}
        aria-label="Scroll through projects"
      >
        <div id="reel">
          <div ref={stage} id="stage">
            {projects.map((project) => (
              <article key={project.name} aria-label={project.title}>
                <div className="copy">
                  <div className="tag">{project.category}</div>
                  <h1
                    className={
                      project.title === project.name ? "short" : undefined
                    }
                  >
                    {project.title}
                  </h1>
                  <p className="result">{project.result}</p>
                  <p>{project.summary}</p>
                  {project.page && (
                    <Link className="more" to={`/${project.page}`}>
                      See how it works
                    </Link>
                  )}
                </div>
                {project.Animation ? (
                  <project.Animation />
                ) : (
                  <ProjectFigure project={project} />
                )}
              </article>
            ))}
          </div>
          <div id="stops" aria-hidden="true">
            {projects.map((project) => (
              <div key={project.name} className="stop" />
            ))}
          </div>
        </div>
      </main>
      <footer>
        <div className="measure">
          <b>{formatNumber(active + 1)}</b> / {formatNumber(projects.length)}
        </div>
        <nav className="timeline" aria-label="Projects">
          <div className="track">
            <input
              type="range"
              aria-label="Scrub projects"
              id="seek"
              ref={seek}
              min={0}
              max={last}
              step={0.001}
              defaultValue={0}
              aria-valuetext={projects[active].title}
              onPointerDown={(event) => {
                dragging.current = true;
                event.currentTarget.setPointerCapture(event.pointerId);
                viewport.current.style.scrollSnapType = "none";
              }}
              onInput={(event) => {
                const value = event.currentTarget.valueAsNumber;
                const view = viewport.current;
                if (dragging.current)
                  view.scrollTop =
                    (value * (view.scrollHeight - view.clientHeight)) / last;
                else jump(Math.round(value));
              }}
              onPointerUp={release}
              onPointerCancel={release}
              onLostPointerCapture={release}
            />
          </div>
          <div className="names">
            {projects.map((project, index) => (
              <button
                key={project.name}
                style={
                  { "--offset": (index / last) * 100 + "%" } as CSSProperties
                }
                aria-label={project.title}
                data-short={project.short}
                aria-current={index === active}
                onClick={() => jump(index)}
              >
                {project.name}
              </button>
            ))}
          </div>
        </nav>
      </footer>
    </div>
  );
}
