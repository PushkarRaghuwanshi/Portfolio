"use client";

import { useState } from "react";
import { ExternalIcon } from "./Icons";

export default function Projects({ projects }) {
  const filters = ["All", ...Array.from(new Set(projects.flatMap((p) => p.categories)))];
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <>
      <div className="chips reveal" role="tablist" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            className={`chip ${filter === f ? "chip--active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="projects">
        {shown.map((p, i) => (
          <article key={`${filter}-${p.title}`} className="card project pop" style={{ animationDelay: `${i * 80}ms` }}>
            <div className="project__head">
              <div className="project__badge-row">
                <span className="project__index">{String(projects.indexOf(p) + 1).padStart(2, "0")}</span>
                {p.badge && (
                  <span className="pill pill--live">
                    <span className="dot" /> {p.badge}
                  </span>
                )}
              </div>
              <h3 className="project__title">{p.title}</h3>
              <p className="project__subtitle">{p.subtitle}</p>
            </div>
            <p className="project__desc">{p.description}</p>
            <ul className="bullets">
              {p.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <div className="tags">
              {p.tech.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
            {p.live && (
              <div className="project__links">
                <a href={p.live} target="_blank" rel="noopener noreferrer" className="link-btn">
                  <ExternalIcon width={16} height={16} /> {p.liveLabel || "Live site"}
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
