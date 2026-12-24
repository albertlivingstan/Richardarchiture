import React from "react";
import { STUDIO_INFO, STUDIO_METRICS, STUDIO_TEAM } from "../data/studioData";
import "./StudioPages.css";

interface AboutPageProps {
  onOpenInquiry: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenInquiry }) => {
  return (
    <div className="subpage container page-transition">
      <div className="subpage__header">
        <span className="subpage__eyebrow">About Richard Architecture Studio</span>
        <h1 className="editorial-statement">
          A young, energetic practice{" "}
          <strong>built on craft and partnership.</strong>
        </h1>
        <p className="subpage__lead">
          Led by {STUDIO_INFO.principal} with 8+ years of experience across
          Architecture, Structural &amp; MEP Engineering, Interiors, and Turnkey
          Design &amp; Build.
        </p>
      </div>

      <div className="subpage__hero-card">
        <img
          src={STUDIO_INFO.studioImage}
          alt="Richard Architecture Studio Team"
        />
      </div>

      <div className="subpage__two-col">
        <div className="subpage__card">
          <h3>Our Vision</h3>
          <p>
            Thoughtfully designed spaces transform how people feel, work, and
            connect. We create architecture and interiors that reflect our
            clients&apos; unique identities while harmonizing with local climate
            and materiality.
          </p>
        </div>
        <div className="subpage__card">
          <h3>Our Mission</h3>
          <p>
            To deliver exceptional architecture and turnkey construction that
            elevate everyday living — prioritizing structural integrity, thermal
            comfort, functionality, and enduring aesthetics.
          </p>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "24px",
          paddingBlock: "32px",
          borderTop: "1px solid rgba(32,32,32,0.1)",
          borderBottom: "1px solid rgba(32,32,32,0.1)",
          marginBottom: "clamp(3rem, 6vw, 5rem)",
        }}
      >
        {STUDIO_METRICS.map((m) => (
          <div key={m.label}>
            <div
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "34px",
                letterSpacing: "-0.8px",
              }}
            >
              {m.value}
            </div>
            <div style={{ fontSize: "13px", color: "var(--color-muted-footer)" }}>
              {m.label}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: "24px" }}>
        <span className="subpage__eyebrow">Leadership &amp; Studio Team</span>
        <div className="team-grid">
          {STUDIO_TEAM.map((member) => (
            <div key={member.name} className="team-card">
              <h4>{member.name}</h4>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: "40px" }}>
        <button
          type="button"
          className="pill-btn pill-btn--primary"
          onClick={onOpenInquiry}
        >
          Schedule a Studio Consultation
        </button>
      </div>
    </div>
  );
};
