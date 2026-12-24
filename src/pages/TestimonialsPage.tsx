import React from "react";
import { CLIENT_TESTIMONIALS } from "../data/studioData";
import "./StudioPages.css";

interface TestimonialsPageProps {
  onOpenInquiry: () => void;
}

export const TestimonialsPage: React.FC<TestimonialsPageProps> = ({
  onOpenInquiry,
}) => {
  return (
    <div className="subpage container page-transition">
      <div className="subpage__header">
        <span className="subpage__eyebrow">Client Testimonials</span>
        <h1 className="editorial-statement">
          Trusted by families, <strong>founders, and institutions.</strong>
        </h1>
        <p className="subpage__lead">
          What our clients say about partnering with Richard Architecture Studio
          across residential villas, interiors, commercial complexes, and
          healthcare spaces.
        </p>
      </div>

      <div className="testimonials-grid">
        {CLIENT_TESTIMONIALS.map((item, idx) => (
          <article
            key={item.id}
            className="testimonial-card stagger-card"
            style={{ animationDelay: `${idx * 80}ms` }}
          >
            <p className="testimonial-card__quote">&ldquo;{item.quote}&rdquo;</p>
            <div className="testimonial-card__footer">
              <div>
                <div className="testimonial-card__client">{item.client}</div>
                <div className="testimonial-card__project">{item.project}</div>
              </div>
              <span className="gallery__tag">{item.category}</span>
            </div>
          </article>
        ))}
      </div>

      <div style={{ marginTop: "48px" }}>
        <button
          type="button"
          className="pill-btn pill-btn--primary"
          onClick={onOpenInquiry}
        >
          Discuss Your Project
        </button>
      </div>
    </div>
  );
};
