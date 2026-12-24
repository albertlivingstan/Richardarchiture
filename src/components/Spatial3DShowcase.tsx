import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Box, ArrowUpRight } from "lucide-react";
import { GALLERY_PROJECTS, ProjectItem } from "../data/studioData";
import { AppRoute } from "../router";
import "./Spatial3DShowcase.css";

interface Spatial3DShowcaseProps {
  onNavigate: (route: AppRoute) => void;
}

const FEATURED_3D_IDS = [
  "skewed-house",
  "athira-hospital",
  "floating-concrete-house",
  "bali-villa-interior",
  "ragavs-square",
  "kodai-villa",
];

export const Spatial3DShowcase: React.FC<Spatial3DShowcaseProps> = ({
  onNavigate,
}) => {
  const items: ProjectItem[] = FEATURED_3D_IDS.map(
    (id) => GALLERY_PROJECTS.find((p) => p.id === id) ?? GALLERY_PROJECTS[0]
  );

  const [activeIndex, setActiveIndex] = useState(1);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const prev = () =>
    setActiveIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setActiveIndex((i) => (i + 1) % items.length);

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 14,
      ry: (x - 0.5) * 18,
      gx: x * 100,
      gy: y * 100,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > items.length / 2) diff -= items.length;
    if (diff < -items.length / 2) diff += items.length;
    return diff;
  };

  return (
    <section className="spatial-3d reveal">
      <div className="container">
        <div className="spatial-3d__header">
          <div>
            <span className="spatial-3d__eyebrow">
              <Box size={13} /> Interactive 3D Spatial View
            </span>
            <p className="editorial-statement spatial-3d__title">
              Explore our architecture <strong>in 3D perspective.</strong>
            </p>
          </div>

          <div className="spatial-3d__controls">
            <button
              type="button"
              className="marquee-section__arrow"
              aria-label="Previous 3D view"
              onClick={prev}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="marquee-section__arrow"
              aria-label="Next 3D view"
              onClick={next}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="spatial-3d__stage">
          {items.map((project, idx) => {
            const offset = getOffset(idx);
            const abs = Math.abs(offset);
            const isActive = offset === 0;
            const visible = abs <= 2;

            const tx = offset * 310;
            const tz = isActive ? 90 : -abs * 150;
            const ry = offset * -24;
            const scale = isActive ? 1 : Math.max(0.72, 1 - abs * 0.14);

            const transform = isActive
              ? `translate3d(${tx}px, 0, ${tz}px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${scale})`
              : `translate3d(${tx}px, 0, ${tz}px) rotateY(${ry}deg) scale(${scale})`;

            return (
              <div
                key={project.id}
                className={`spatial-3d__card ${isActive ? "is-active" : ""}`}
                style={{
                  transform,
                  opacity: visible ? (isActive ? 1 : Math.max(0.38, 1 - abs * 0.3)) : 0,
                  zIndex: 10 - abs,
                  pointerEvents: visible ? "auto" : "none",
                }}
                onMouseMove={isActive ? handlePointerMove : undefined}
                onMouseLeave={isActive ? resetTilt : undefined}
                onClick={() => {
                  if (isActive) {
                    onNavigate({ page: "project-detail", id: project.id });
                  } else {
                    setActiveIndex(idx);
                  }
                }}
                role="button"
                tabIndex={visible ? 0 : -1}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (isActive) {
                      onNavigate({ page: "project-detail", id: project.id });
                    } else {
                      setActiveIndex(idx);
                    }
                  }
                }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="spatial-3d__img"
                  loading="lazy"
                />
                {isActive && (
                  <div
                    className="spatial-3d__sheen"
                    style={{
                      background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.22), transparent 55%)`,
                    }}
                  />
                )}
                <div className="spatial-3d__scrim" />

                <div className="spatial-3d__meta">
                  <span className="spatial-3d__cat">
                    {project.category}
                    {project.area ? ` · ${project.area}` : ""}
                  </span>
                  <div className="spatial-3d__name-row">
                    <h3 className="spatial-3d__name">{project.title}</h3>
                    {isActive && (
                      <span className="spatial-3d__open">
                        Open <ArrowUpRight size={14} />
                      </span>
                    )}
                  </div>
                  <p className="spatial-3d__loc">{project.location}</p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="spatial-3d__hint">
          Move cursor over the center frame for 3D depth · Click side frames to
          orbit · Click center frame to open case study
        </p>
      </div>
    </section>
  );
};
