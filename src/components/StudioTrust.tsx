import React from "react";
import { STUDIO_INFO, STUDIO_METRICS } from "../data/studioData";
import "./StudioTrust.css";

interface StudioTrustProps {
  onOpenInquiry: () => void;
}

export const StudioTrust: React.FC<StudioTrustProps> = ({ onOpenInquiry }) => {
  return (
    <section className="studio-trust container reveal">
      <div className="studio-trust__grid">
        <div className="studio-trust__media">
          <img
            src={STUDIO_INFO.studioImage}
            alt={`${STUDIO_INFO.principal} — ${STUDIO_INFO.name}`}
            className="studio-trust__img"
            loading="lazy"
          />
          <div className="studio-trust__badge">
            <span className="studio-trust__badge-name">
              {STUDIO_INFO.principal}
            </span>
            <span className="studio-trust__badge-role">
              {STUDIO_INFO.principalRole}
            </span>
          </div>
        </div>

        <div className="studio-trust__content">
          <span className="studio-trust__eyebrow">About the Studio</span>
          <p className="editorial-statement studio-trust__headline">
            We treat every client <strong>as a design partner.</strong>
          </p>
          <p className="studio-trust__copy">
            Led by {STUDIO_INFO.principal} in Tenkasi, {STUDIO_INFO.name} brings
            together architectural design, structural &amp; MEP engineering,
            interior architecture, and turnkey construction under one accountable
            roof — so your space is delivered on time, on budget, and true to
            every drawing.
          </p>

          <div className="studio-trust__metrics">
            {STUDIO_METRICS.map((m) => (
              <div key={m.label} className="studio-trust__metric">
                <span className="studio-trust__metric-val">{m.value}</span>
                <span className="studio-trust__metric-label">{m.label}</span>
              </div>
            ))}
          </div>

          <div className="studio-trust__actions">
            <button
              type="button"
              className="pill-btn pill-btn--primary"
              onClick={onOpenInquiry}
            >
              Book a Studio Consultation
            </button>
            <a
              href={STUDIO_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="pill-btn pill-btn--outline"
            >
              WhatsApp Studio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
