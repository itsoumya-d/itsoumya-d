import { useState } from "react";
import type { KeyboardEvent } from "react";
import type { Project } from "../data/projects";
import { PixelField } from "./PixelField";
import { ProjectFigure } from "./ProjectFigure";

interface ProjectCardProps {
  project: Project;
  selected: boolean;
  onOpen: (id: string) => void;
}

export function ProjectCard({ project, selected, onOpen }: ProjectCardProps) {
  const [hover, setHover] = useState(false);
  const active = hover || selected;

  const open = () => onOpen(project.id);

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  };

  return (
    <article
      className={`project-card${active ? " is-active" : ""}${selected ? " is-selected" : ""}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      onClick={open}
      onKeyDown={onKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Open ${project.name}`}
    >
      <div className="project-card__top">
        <span className="project-card__index">{project.index}</span>
        <span className="project-card__domain">{project.domain}</span>
        <span className="project-card__status">{project.status}</span>
      </div>

      <div className="project-card__figure">
        <PixelField active={active} />
        <ProjectFigure
          figure={project.figure}
          theme="dark"
          intensity={active ? 0.86 : 0.44}
          play={active}
          label={`${project.name}: ${project.kicker}`}
        />
        <span className="project-card__figure-name">{project.figure}</span>
      </div>

      <div className="project-card__body">
        <h3>{project.name}</h3>
        <p className="project-card__kicker">{project.kicker}</p>
        <p className="project-card__description">{project.description}</p>
        <div className="project-card__footer">
          <span>{project.proof}</span>
          <span className="project-card__open">
            Open file
            <Arrow />
          </span>
        </div>
      </div>
    </article>
  );
}

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 13 13 3M6 3h7v7" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
