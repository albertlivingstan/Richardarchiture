import React, { useState } from "react";
import {
  ALL_PROJECT_CATEGORIES,
  GALLERY_PROJECTS,
  ProjectCategory,
  ProjectItem,
} from "../data/studioData";
import "./ProjectGallery.css";

interface ProjectGalleryProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenInquiry: () => void;
}

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  ...ALL_PROJECT_CATEGORIES,
];

export const ProjectGallery: React.FC<ProjectGalleryProps> = ({
  onSelectProject,
  onOpenInquiry,
}) => {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    activeCategory === "All"
      ? GALLERY_PROJECTS
      : GALLERY_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="gallery container reveal">
      <div className="gallery__header">
        <p className="editorial-statement gallery__title">
          Designed to belong, <strong>naturally stands out.</strong>
        </p>

        <div className="gallery__controls">
          <div className="gallery__filters" role="tablist">
            {CATEGORIES.map((cat) => (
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
                {cat}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="pill-btn pill-btn--primary"
            onClick={onOpenInquiry}
          >
            Discuss Your Project
          </button>
        </div>
      </div>

      <div className="gallery__grid">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="gallery__card"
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
              <span className="gallery__hover-badge">{project.scope} ↗</span>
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
    </section>
  );
};
