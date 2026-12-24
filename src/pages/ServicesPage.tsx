import React, { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { SERVICES_LIST, ServiceSlug } from "../data/studioData";
import "./StudioPages.css";

interface ServicesPageProps {
  initialSlug?: ServiceSlug;
  onOpenInquiry: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  initialSlug,
  onOpenInquiry,
}) => {
  const [activeSlug, setActiveSlug] = useState<ServiceSlug>(
    initialSlug ?? SERVICES_LIST[0].slug
  );

  useEffect(() => {
    if (initialSlug) setActiveSlug(initialSlug);
  }, [initialSlug]);

  const activeService =
    SERVICES_LIST.find((s) => s.slug === activeSlug) ?? SERVICES_LIST[0];

  return (
    <div className="subpage container page-transition">
      <div className="subpage__header">
        <span className="subpage__eyebrow">Our Services</span>
        <h1 className="editorial-statement">
          Integrated design, engineering,{" "}
          <strong>and turnkey execution.</strong>
        </h1>
      </div>

      <div className="service-tabs" role="tablist">
        {SERVICES_LIST.map((srv) => (
          <button
            key={srv.slug}
            type="button"
            role="tab"
            aria-selected={srv.slug === activeSlug}
            className={`gallery__filter-pill ${
              srv.slug === activeSlug ? "is-active" : ""
            }`}
            style={{
              border: "1px solid rgba(32,32,32,0.12)",
              padding: "10px 18px",
            }}
            onClick={() => setActiveSlug(srv.slug)}
          >
            {srv.title}
          </button>
        ))}
      </div>

      <div key={activeService.slug} className="service-detail page-transition">
        <div className="service-detail__img-wrap">
          <img src={activeService.image} alt={activeService.title} />
        </div>

        <div>
          <span className="subpage__eyebrow">{activeService.shortTitle}</span>
          <h2
            className="editorial-statement"
            style={{ fontSize: "clamp(1.6rem, 2.5vw, 2.25rem)" }}
          >
            {activeService.tagline}
          </h2>
          <p
            style={{
              marginTop: "16px",
              lineHeight: 1.6,
              color: "rgba(32,32,32,0.8)",
            }}
          >
            {activeService.description}
          </p>

          <ul className="service-detail__list">
            {activeService.deliverables.map((d) => (
              <li key={d}>
                <Check size={16} />
                <span>{d}</span>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: "28px" }}>
            <button
              type="button"
              className="pill-btn pill-btn--primary"
              onClick={onOpenInquiry}
            >
              Inquire About {activeService.shortTitle}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
