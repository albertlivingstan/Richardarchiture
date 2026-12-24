import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Box, Check, MapPin, Share2 } from "lucide-react";
import { GALLERY_PROJECTS, ProjectItem, STUDIO_INFO } from "../data/studioData";
import { AppRoute } from "../router";
import "./StudioPages.css";

interface ProjectDetailPageProps {
  projectId: string;
  onNavigate: (route: AppRoute) => void;
  onOpenInquiry: () => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  projectId,
  onNavigate,
  onOpenInquiry,
}) => {
  const currentIndex = GALLERY_PROJECTS.findIndex((p) => p.id === projectId);
  const project: ProjectItem =
    GALLERY_PROJECTS[currentIndex >= 0 ? currentIndex : 0];
  const nextProject =
    GALLERY_PROJECTS[(Math.max(0, currentIndex) + 1) % GALLERY_PROJECTS.length];

  const images =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [project.image];
  const [activeImg, setActiveImg] = useState(0);
  const [copied, setCopied] = useState(false);
  const [is3D, setIs3D] = useState(true);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    setActiveImg(0);
    setCopied(false);
    setTilt({ rx: 0, ry: 0 });
  }, [projectId]);

  const handle3DMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!is3D) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 10,
      ry: (x - 0.5) * 12,
    });
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="subpage container page-transition">
      <button
        type="button"
        onClick={() =>
          onNavigate({ page: "projects", category: project.category })
        }
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          fontSize: "14px",
          color: "var(--color-muted-footer)",
          marginBottom: "24px",
        }}
      >
        <ArrowLeft size={16} /> Back to {project.category} Projects
      </button>

      <div className="subpage__header" style={{ marginBottom: "2rem" }}>
        <span className="subpage__eyebrow">{project.category}</span>
        <h1 className="editorial-statement">
          {project.title}{" "}
          <strong>{project.area ? `— ${project.area}` : ""}</strong>
        </h1>
        <p className="subpage__lead" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <MapPin size={18} /> {project.location} · {project.scope}
        </p>
      </div>

      {/* Main Hero Image with Interactive 3D Perspective */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "10px" }}>
        <button
          type="button"
          className={`pill-btn ${is3D ? "pill-btn--primary" : "pill-btn--outline"}`}
          style={{ padding: "8px 14px", fontSize: "12.5px" }}
          onClick={() => {
            setIs3D((v) => !v);
            setTilt({ rx: 0, ry: 0 });
          }}
        >
          <Box size={14} /> {is3D ? "3D Perspective On" : "Enable 3D Perspective"}
        </button>
      </div>

      <div
        style={{ perspective: "1300px", marginBottom: "18px" }}
        onMouseMove={handle3DMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      >
        <div
          className="subpage__hero-card"
          style={{
            marginBottom: 0,
            transform: is3D
              ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${
                  tilt.rx || tilt.ry ? 1.015 : 1
                })`
              : "none",
            transition: "transform 0.16s ease-out",
            boxShadow: is3D
              ? "0 28px 65px rgba(0, 0, 0, 0.18)"
              : "none",
          }}
        >
          <img src={images[activeImg]} alt={project.title} />
        </div>
      </div>

      {/* Multi-image Thumbnail Strip (when project has multiple photos) */}
      {images.length > 1 && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
            gap: "12px",
            marginBottom: "clamp(2.5rem, 5vw, 4rem)",
          }}
        >
          {images.map((img, idx) => (
            <button
              key={img}
              type="button"
              onClick={() => setActiveImg(idx)}
              style={{
                borderRadius: "14px",
                overflow: "hidden",
                aspectRatio: "16 / 10",
                border:
                  idx === activeImg
                    ? "2px solid var(--color-text)"
                    : "2px solid transparent",
                opacity: idx === activeImg ? 1 : 0.65,
                transition: "opacity 0.2s, border-color 0.2s",
              }}
            >
              <img
                src={img}
                alt={`${project.title} view ${idx + 1}`}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </button>
          ))}
        </div>
      )}

      {/* Metadata + Narrative */}
      <div className="service-detail" style={{ alignItems: "start", marginTop: "24px" }}>
        <div>
          <span className="subpage__eyebrow">Architectural Overview</span>
          {(project.description && project.description.length > 0
            ? project.description
            : [
                `${project.title} is a ${project.category.toLowerCase()} commission designed by ${STUDIO_INFO.name} in ${project.location}, uniting ${project.scope.toLowerCase()} with climate-responsive planning and enduring materiality.`,
              ]
          ).map((para, i) => (
            <p
              key={i}
              style={{
                marginTop: i === 0 ? "8px" : "16px",
                lineHeight: 1.65,
                color: "rgba(32, 32, 32, 0.85)",
              }}
            >
              {para}
            </p>
          ))}

          {project.highlights && (
            <ul className="service-detail__list" style={{ marginTop: "28px" }}>
              {project.highlights.map((h) => (
                <li key={h}>
                  <Check size={16} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="subpage__card">
          <h3>Project Specifications</h3>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              marginTop: "16px",
              fontSize: "15px",
            }}
          >
            <div>
              <span style={{ color: "var(--color-muted-footer)", fontSize: "13px" }}>
                Project Name
              </span>
              <div>{project.title}</div>
            </div>
            {project.client && (
              <div>
                <span style={{ color: "var(--color-muted-footer)", fontSize: "13px" }}>
                  Client
                </span>
                <div>{project.client}</div>
              </div>
            )}
            <div>
              <span style={{ color: "var(--color-muted-footer)", fontSize: "13px" }}>
                Location
              </span>
              <div>{project.location}</div>
            </div>
            {project.area && (
              <div>
                <span style={{ color: "var(--color-muted-footer)", fontSize: "13px" }}>
                  Built-up Area
                </span>
                <div>{project.area}</div>
              </div>
            )}
            <div>
              <span style={{ color: "var(--color-muted-footer)", fontSize: "13px" }}>
                Principal Architect
              </span>
              <div>{project.architect ?? STUDIO_INFO.principal}</div>
            </div>
            <div>
              <span style={{ color: "var(--color-muted-footer)", fontSize: "13px" }}>
                Scope
              </span>
              <div>{project.scope}</div>
            </div>
          </div>

          <button
            type="button"
            className="pill-btn pill-btn--primary"
            style={{ width: "100%", marginTop: "24px" }}
            onClick={onOpenInquiry}
          >
            Discuss a Similar Project
          </button>

          <button
            type="button"
            className="pill-btn pill-btn--outline"
            style={{ width: "100%", marginTop: "10px" }}
            onClick={handleShare}
          >
            <Share2 size={14} />{" "}
            {copied ? "Project Link Copied" : "Share Project Link"}
          </button>
        </div>
      </div>

      {/* Next Project Strip */}
      <div
        style={{
          marginTop: "clamp(3.5rem, 6vw, 5rem)",
          paddingTop: "28px",
          borderTop: "1px solid rgba(32, 32, 32, 0.1)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <span style={{ color: "var(--color-muted-footer)", fontSize: "14px" }}>
          Next in Portfolio
        </span>
        <button
          type="button"
          className="pill-btn pill-btn--outline"
          onClick={() =>
            onNavigate({ page: "project-detail", id: nextProject.id })
          }
        >
          {nextProject.title} <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
};
