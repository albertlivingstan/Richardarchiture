import React from "react";
import { STUDIO_INFO } from "../data/studioData";
import "./ClosingCta.css";

interface ClosingCtaProps {
  onOpenInquiry: () => void;
}

export const ClosingCta: React.FC<ClosingCtaProps> = ({ onOpenInquiry }) => {
  return (
    <section id="contact" className="closing-cta reveal">
      <div className="container">
        <div className="closing-cta__frame">
          <img
            src={STUDIO_INFO.ctaImage}
            alt="Richard Architecture Studio — Bright Interior Space"
            className="closing-cta__img"
            loading="lazy"
          />
          <div className="closing-cta__scrim" />

          <div className="closing-cta__content">
            <p className="editorial-statement closing-cta__headline">
              Let&apos;s shape your <strong>next space together.</strong>
            </p>
            <button
              type="button"
              className="pill-btn pill-btn--primary"
              onClick={onOpenInquiry}
            >
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
