import { useState } from "react";
import type { projects } from "./projectData";

type Project = (typeof projects)[number];
export function ProjectFigure({ project }: { project: Project }) {
  const [value, setValue] = useState(project.initial);
  const { image, note } = project.draw(value);
  return (
    <figure>
      <div className="label">
        <span>{project.label}</span>
        <span>{project.kind}</span>
      </div>
      <svg viewBox="0 0 600 365" role="img" aria-label={project.label}>
        {image}
      </svg>
      <div className="tools">
        {project.options ? (
          project.options.map((option, index) => (
            <button
              key={option}
              aria-pressed={value === index}
              onClick={() => setValue(index)}
            >
              {option}
            </button>
          ))
        ) : (
          <>
            <span>{project.action}</span>
            <input
              type="range"
              aria-label={project.label}
              min={project.min}
              max={project.max}
              value={value}
              onChange={(event) => setValue(event.currentTarget.valueAsNumber)}
            />
            <output>
              {value} / {project.max}
            </output>
          </>
        )}
      </div>
      <figcaption className="note" aria-live="polite">
        {note}
      </figcaption>
    </figure>
  );
}
