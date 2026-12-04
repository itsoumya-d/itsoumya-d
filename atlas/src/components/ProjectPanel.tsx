import { useEffect, useRef, useState } from "react";
import type { Project } from "../data/projects";

interface ProjectPanelProps {
  project: Project;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectPanel({ project, onClose, onPrev, onNext }: ProjectPanelProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    closeRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onPrev();
      if (event.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onNext, onPrev]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="panel-layer" role="presentation" onMouseDown={onClose}>
      <aside
        className="project-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-panel-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="project-panel__top">
          <span className="project-panel__index">{project.index} / 14</span>
          <div className="project-panel__controls">
            <button type="button" className="icon-button" onClick={copy} aria-label="Copy link to this project">
              {copied ? "Copied" : "Copy link"}
            </button>
            <button ref={closeRef} type="button" className="icon-button" onClick={onClose} aria-label="Close project">
              Close
            </button>
          </div>
        </div>

        <p className="project-panel__domain">{project.domain}</p>
        <h2 id="project-panel-title">{project.name}</h2>
        <p className="project-panel__kicker">{project.kicker}</p>
        <p className="project-panel__detail">{project.detail}</p>

        <div className="project-panel__meta">
          <div>
            <span>Status</span>
            <b>{project.status}</b>
          </div>
          <div>
            <span>Proof</span>
            <b>{project.proof}</b>
          </div>
        </div>

        <div className="project-panel__stack" aria-label="Stack">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div className="project-panel__links">
          <a className="button button--primary" href={project.href} target="_blank" rel="noreferrer">
            Open source / product
            <Arrow />
          </a>
          {project.secondaryHref ? (
            <a className="button button--quiet" href={project.secondaryHref} target="_blank" rel="noreferrer">
              {project.secondaryLabel ?? "Secondary link"}
              <Arrow />
            </a>
          ) : null}
        </div>

        <div className="project-panel__nav">
          <button type="button" className="button button--text" onClick={onPrev}>
            ← Previous
          </button>
          <button type="button" className="button button--text" onClick={onNext}>
            Next →
          </button>
        </div>
      </aside>
    </div>
  );
}

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 13 13 3M6 3h7v7" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
