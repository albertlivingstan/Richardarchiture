import React from "react";
import { Play, ExternalLink } from "lucide-react";
import { STUDIO_INFO } from "../data/studioData";
import "./StudioPages.css";

interface MediaPageProps {
  onOpenInquiry: () => void;
}

const MEDIA_CHANNELS = [
  {
    title: "YouTube — Studio Walkthroughs & Films",
    handle: "@richardarchstudio",
    description:
      "Site tours, 3D architectural walkthroughs, and completed project stories from Tenkasi and across South India.",
    url: STUDIO_INFO.youtube,
    image: "/images/intro-video-bg.jpg",
  },
  {
    title: "Instagram — Daily Design & Site Updates",
    handle: "@richard_architecture_studio",
    description:
      "Behind-the-scenes material boards, structural progress, and completed residential & interior photography.",
    url: STUDIO_INFO.instagram,
    image: "/images/post-1.jpg",
  },
  {
    title: "Facebook — Community & Milestones",
    handle: "Richard Architecture Studio",
    description:
      "Project announcements, client handovers, and architectural updates from our Tenkasi studio.",
    url: STUDIO_INFO.facebook,
    image: "/images/post-2.jpg",
  },
];

export const MediaPage: React.FC<MediaPageProps> = ({ onOpenInquiry }) => {
  return (
    <div className="subpage container page-transition">
      <div className="subpage__header">
        <span className="subpage__eyebrow">Media &amp; Films</span>
        <h1 className="editorial-statement">
          Architecture in motion, <strong>from studio to site.</strong>
        </h1>
        <p className="subpage__lead">
          Explore project films, walkthroughs, and design stories from{" "}
          {STUDIO_INFO.name}.
        </p>
      </div>

      {/* Featured Film Card */}
      <a
        href="https://www.youtube.com/watch?v=xpKymnc_TTM"
        target="_blank"
        rel="noreferrer"
        className="subpage__hero-card"
        style={{
          position: "relative",
          display: "block",
          textDecoration: "none",
        }}
      >
        <img
          src="/images/intro-video-bg.jpg"
          alt="Richard Architecture Studio — Featured Film"
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.35)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "14px",
            color: "#fff",
          }}
        >
          <span
            style={{
              width: "68px",
              height: "68px",
              borderRadius: "9999px",
              background: "rgba(255,255,255,0.92)",
              color: "#202020",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Play size={26} fill="currentColor" />
          </span>
          <span style={{ fontSize: "15px", letterSpacing: "0.02em" }}>
            Watch Studio Walkthrough on YouTube ↗
          </span>
        </div>
      </a>

      <div className="pillars-grid">
        {MEDIA_CHANNELS.map((item, idx) => (
          <a
            key={item.title}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="pillar-card stagger-card"
            style={{ animationDelay: `${idx * 80}ms` }}
          >
            <img
              src={item.image}
              alt={item.title}
              className="pillar-card__img"
              loading="lazy"
            />
            <div className="pillar-card__body">
              <span className="pillar-card__num">{item.handle}</span>
              <h2
                className="pillar-card__title"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "8px",
                }}
              >
                <span>{item.title}</span>
                <ExternalLink size={18} />
              </h2>
              <p className="pillar-card__desc">{item.description}</p>
            </div>
          </a>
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
