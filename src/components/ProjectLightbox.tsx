import React from "react";
import { X, MapPin } from "lucide-react";
import { ProjectItem } from "../data/studioData";
import "./Modals.css";

interface ProjectLightboxProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquire: () => void;
}

export const ProjectLightbox: React.FC<ProjectLightboxProps> = ({
  project,
  onClose,
  onInquire,
}) => {
  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <div
        className="modal-card modal-card--lightbox"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close project preview"
        >
          <X size={20} />
        </button>

        <div className="lightbox__img-wrap">
          <img
            src={project.image}
            alt={project.title}
            className="lightbox__img"
          />
        </div>

        <div className="lightbox__body">
          <div>
            <span className="modal-eyebrow">
              {project.category}
              {project.area ? ` · ${project.area}` : ""}
            </span>
            <h3 className="lightbox__title">{project.title}</h3>
            <p className="lightbox__subtitle">{project.scope}</p>
            <p className="lightbox__loc">
              <MapPin size={14} /> {project.location}
            </p>
          </div>

          <button
            type="button"
            className="pill-btn pill-btn--primary"
            onClick={() => {
              onClose();
              onInquire();
            }}
          >
            Inquire About Similar Space
          </button>
        </div>
      </div>
    </div>
  );
};
