import React from "react";
import { WHY_CHOOSE_PILLARS } from "../data/studioData";
import "./StudioPages.css";

interface WhyChooseUsPageProps {
  onOpenInquiry: () => void;
}

export const WhyChooseUsPage: React.FC<WhyChooseUsPageProps> = ({
  onOpenInquiry,
}) => {
  return (
    <div className="subpage container page-transition">
      <div className="subpage__header">
        <span className="subpage__eyebrow">Why Choose Us</span>
        <h1 className="editorial-statement">
          Designing trust, <strong>building excellence.</strong>
        </h1>
        <p className="subpage__lead">
          From concept to completion, discover how we bring your vision to life
          with innovation, transparent collaboration, and expert craftsmanship.
        </p>
      </div>

      <div className="pillars-grid">
        {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
          <article
            key={pillar.num}
            className="pillar-card stagger-card"
            style={{ animationDelay: `${idx * 80}ms` }}
          >
            <img
              src={pillar.image}
              alt={pillar.title}
              className="pillar-card__img"
              loading="lazy"
            />
            <div className="pillar-card__body">
              <span className="pillar-card__num">{pillar.num}</span>
              <h2 className="pillar-card__title">{pillar.title}</h2>
              <p className="pillar-card__desc">{pillar.description}</p>
            </div>
          </article>
        ))}
      </div>

      <div style={{ marginTop: "48px", textAlign: "center" }}>
        <button
          type="button"
          className="pill-btn pill-btn--primary"
          onClick={onOpenInquiry}
        >
          Start a Project With Us
        </button>
      </div>
    </div>
  );
};
