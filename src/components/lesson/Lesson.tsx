import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import type { useLoop } from "./useLoop";
import "./lesson.css";

// The shared frame for every project page.
export function Lesson({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  useEffect(() => {
    const previous = document.title;
    document.title = `${title} · Jayden Lin`;
    window.scrollTo(0, 0);
    return () => {
      document.title = previous;
    };
  }, [title]);
  return (
    <div className="lesson">
      <nav className="lesson-nav" aria-label="Site">
        <Link to={`/#${id}`} className="lesson-name">
          Jayden Lin
        </Link>
        <div>
          <Link to={`/#${id}`}>All projects</Link>
          <a href="https://github.com/jhtl99" target="_blank" rel="noopener">
            GitHub
          </a>
          <a href="mailto:jaydenl@andrew.cmu.edu">Email</a>
        </div>
      </nav>
      <main>{children}</main>
    </div>
  );
}

// One part of a page, with optional margin notes beside it.
export function Part({
  id,
  notes,
  children,
}: {
  id?: string;
  notes?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="part">
      <div className="part-main">{children}</div>
      {notes && <aside className="part-notes">{notes}</aside>}
    </section>
  );
}

export function Figure({
  loop,
  label,
  caption,
  children,
}: {
  loop: ReturnType<typeof useLoop>;
  label: string;
  caption: ReactNode;
  children: ReactNode;
}) {
  return (
    <figure ref={loop.ref} className="fig">
      <div role="img" aria-label={label}>
        {children}
      </div>
      <figcaption>
        <span>{caption}</span>
        <span className="fig-controls">
          <button onClick={loop.toggle}>
            {loop.playing ? "Pause" : "Play"}
          </button>
          <button onClick={loop.step}>Step</button>
        </span>
      </figcaption>
    </figure>
  );
}

export function Bars({
  rows,
  max,
  unit,
}: {
  rows: { name: string; value: number; shown?: string; quiet?: boolean }[];
  max: number;
  unit: string;
}) {
  return (
    <dl className="bars">
      {rows.map((row) => (
        <div key={row.name}>
          <dt>{row.name}</dt>
          <dd>
            <i
              className={row.quiet ? "quiet" : undefined}
              style={{ width: `${(row.value / max) * 78}%` }}
            />
            <b>
              {row.shown ?? Math.round(row.value)}
              {unit === "%" ? "%" : ` ${unit}`}
            </b>
          </dd>
        </div>
      ))}
    </dl>
  );
}
