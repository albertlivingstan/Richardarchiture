import React, { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  ALL_PROJECT_CATEGORIES,
  GALLERY_PROJECTS,
  ProjectCategory,
  ProjectItem,
} from "../data/studioData";
import "./StudioPages.css";

interface ProjectsPageProps {
  initialCategory?: ProjectCategory | "All";
  onSelectProject: (project: ProjectItem) => void;
  onOpenInquiry: () => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  initialCategory = "All",
  onSelectProject,
  onOpenInquiry,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | "All">(
    initialCategory
  );
  const [query, setQuery] = useState("");

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: GALLERY_PROJECTS.length };
    for (const p of GALLERY_PROJECTS) {
      map[p.category] = (map[p.category] ?? 0) + 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GALLERY_PROJECTS.filter((p) => {
      const catMatch =
        activeCategory === "All" || p.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        (p.area?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [activeCategory, query]);

  return (
    <div className="subpage container page-transition">
      <div className="subpage__header" style={{ marginBottom: "2rem" }}>
        <span className="subpage__eyebrow">
          Portfolio · {GALLERY_PROJECTS.length} Commissions Across 8 Typologies
        </span>
        <h1 className="editorial-statement">
          Spaces crafted to belong, <strong>built to endure.</strong>
        </h1>
      </div>

      {/* Search + Category Filter Bar */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          marginBottom: "32px",
        }}
      >
        <div
          className="gallery__filters"
          style={{ flexWrap: "wrap" }}
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "All"}
            className={`gallery__filter-pill ${
              activeCategory === "All" ? "is-active" : ""
            }`}
            onClick={() => setActiveCategory("All")}
          >
            All ({counts.All})
          </button>
          {ALL_PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              className={`gallery__filter-pill ${
                activeCategory === cat ? "is-active" : ""
              }`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat} ({counts[cat] ?? 0})
            </button>
          ))}
        </div>

        <div
          style={{
            position: "relative",
            minWidth: "240px",
            flex: "0 1 300px",
          }}
        >
          <Search
            size={15}
            style={{
              position: "absolute",
              left: "14px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--color-muted-footer)",
              pointerEvents: "none",
            }}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, city, or Sq.ft..."
            aria-label="Search projects"
            style={{
              width: "100%",
              padding: "10px 14px 10px 38px",
              borderRadius: "var(--radius-pill)",
              border: "1px solid rgba(32, 32, 32, 0.14)",
              backgroundColor: "var(--color-canvas)",
              fontFamily: "inherit",
              fontSize: "14px",
              color: "var(--color-text)",
              outline: "none",
            }}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div
          style={{
            padding: "48px 24px",
            textAlign: "center",
            borderRadius: "var(--radius-card)",
            backgroundColor: "var(--color-surface-light)",
          }}
        >
          <p style={{ color: "var(--color-muted-footer)" }}>
            No projects matched &ldquo;{query}&rdquo; in {activeCategory}.
          </p>
          <button
            type="button"
            className="pill-btn pill-btn--outline"
            style={{ marginTop: "14px" }}
            onClick={() => {
              setQuery("");
              setActiveCategory("All");
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="gallery__grid">
          {filtered.map((project, idx) => (
            <article
              key={project.id}
              className="gallery__card stagger-card"
              style={{ animationDelay: `${Math.min(idx, 8) * 50}ms` }}
              onClick={() => onSelectProject(project)}
              tabIndex={0}
              role="button"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
            >
              <div className="gallery__image-wrap">
                <img
                  src={project.image}
                  alt={`${project.title} — ${project.subtitle}`}
                  className="gallery__image"
                  loading="lazy"
                />
                <span className="gallery__hover-badge">
                  View Case Study ↗
                </span>
              </div>
              <div className="gallery__meta">
                <span className="gallery__caption">
                  {project.title} — {project.subtitle}
                </span>
                <span className="gallery__tag">{project.category}</span>
              </div>
            </article>
          ))}
        </div>
      )}

      <div style={{ marginTop: "48px", textAlign: "center" }}>
        <button
          type="button"
          className="pill-btn pill-btn--primary"
          onClick={onOpenInquiry}
        >
          Start a Project With Our Studio
        </button>
      </div>
    </div>
  );
};
