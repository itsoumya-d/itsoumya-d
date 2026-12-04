import { useEffect, useMemo, useState } from "react";
import { Hero } from "./components/Hero";
import { ProjectCard } from "./components/ProjectCard";
import { ProjectPanel } from "./components/ProjectPanel";
import { domains, indexProjects, projects } from "./data/projects";
import type { Domain } from "./data/projects";
import "./App.css";

const allDomains: Array<Domain | "All"> = domains;

function projectFromHash() {
  const id = window.location.hash.replace(/^#\/?/, "");
  return projects.some((project) => project.id === id) ? id : null;
}

export default function App() {
  const [domain, setDomain] = useState<Domain | "All">("All");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(() => projectFromHash());

  useEffect(() => {
    const sync = () => setSelectedId(projectFromHash());
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return projects.filter((project) => {
      const inDomain = domain === "All" || project.domain === domain;
      const inQuery =
        !needle ||
        `${project.name} ${project.kicker} ${project.description} ${project.stack.join(" ")}`
          .toLowerCase()
          .includes(needle);
      return inDomain && inQuery;
    });
  }, [domain, query]);

  const selected = selectedId ? projects.find((project) => project.id === selectedId) ?? null : null;
  const selectedIndex = selected ? projects.findIndex((project) => project.id === selected.id) : -1;

  const openProject = (id: string) => {
    setSelectedId(id);
    history.replaceState(null, "", `#${id}`);
  };

  const closeProject = () => {
    setSelectedId(null);
    history.replaceState(null, "", window.location.pathname + window.location.search);
  };

  const move = (direction: -1 | 1) => {
    if (selectedIndex < 0) return;
    const next = (selectedIndex + direction + projects.length) % projects.length;
    openProject(projects[next].id);
  };

  const explore = () => {
    document.getElementById("map")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Soumya Debnath atlas home">
          <span className="brand-mark">SD</span>
          <span className="brand-slash">/</span>
          <span className="brand-label">ATLAS</span>
        </a>
        <nav className="site-nav" aria-label="Primary">
          <a href="#map">Map</a>
          <a href="#index">Index</a>
          <a href="https://github.com/itsoumya-d" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </nav>
        <p className="site-status">
          <span className="signal-dot" />
          Open to visa-sponsored roles
        </p>
      </header>

      <main>
        <Hero onExplore={explore} />

        <section className="map-section" id="map" aria-labelledby="map-title">
          <div className="section-head">
            <div>
              <p className="eyebrow">THE ATLAS / 14 OPEN FILES</p>
              <h2 id="map-title">Every project is a place you can enter.</h2>
            </div>
            <p className="section-note">
              Hover a card to make its system move. Open a file for the full story, the proof, and the
              source. The figures are not illustrations; each one responds to your pointer.
            </p>
          </div>

          <div className="filter-bar">
            <div className="filter-chips" role="group" aria-label="Filter projects by domain">
              {allDomains.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`chip${domain === item ? " is-active" : ""}`}
                  onClick={() => setDomain(item)}
                  aria-pressed={domain === item}
                >
                  {item}
                  <span>{item === "All" ? projects.length : projects.filter((project) => project.domain === item).length}</span>
                </button>
              ))}
            </div>
            <label className="search">
              <span className="search-label">Search</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="gateway, mobile, audit…"
              />
            </label>
          </div>

          {filtered.length ? (
            <div className="project-grid">
              {filtered.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  selected={project.id === selectedId}
                  onOpen={openProject}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No open files match that filter.</p>
              <button type="button" className="button button--quiet" onClick={() => { setDomain("All"); setQuery(""); }}>
                Clear filter
              </button>
            </div>
          )}
        </section>

        <section className="index-section" id="index" aria-labelledby="index-title">
          <div className="section-head section-head--compact">
            <div>
              <p className="eyebrow">INDEX / OTHER SIGNALS</p>
              <h2 id="index-title">The rest of the workbench.</h2>
            </div>
            <p className="section-note">
              Smaller experiments, shared primitives, and research threads. All public, all with their
              own boundaries.
            </p>
          </div>
          <div className="index-list">
            {indexProjects.map((project, i) => (
              <a key={project.name} href={project.href} target="_blank" rel="noreferrer" className="index-row">
                <span className="index-row__number">{String(i + 1).padStart(2, "0")}</span>
                <span className="index-row__name">{project.name}</span>
                <span className="index-row__note">{project.note}</span>
                <Arrow />
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <p className="footer-title">Build systems that show their work.</p>
          <p className="footer-copy">
            Interactive figures by{" "}
            <a href="https://hairline.lucasmarkes.com" target="_blank" rel="noreferrer">
              Hairline
            </a>
            . Pixel fields adapted from{" "}
            <a href="https://www.originkit.dev/components/pixelcard" target="_blank" rel="noreferrer">
              Originkit
            </a>
            . Intro choreography written as a{" "}
            <a href="https://prompt-motion.com/templates" target="_blank" rel="noreferrer">
              Prompt Motion
            </a>{" "}
            brief.
          </p>
        </div>
        <div className="footer-links">
          <a href="https://github.com/itsoumya-d" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/soumya-debnath-83a68a237/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="mailto:soumyadebnath1619@gmail.com">Email</a>
        </div>
      </footer>

      {selected ? (
        <ProjectPanel
          project={selected}
          onClose={closeProject}
          onPrev={() => move(-1)}
          onNext={() => move(1)}
        />
      ) : null}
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
