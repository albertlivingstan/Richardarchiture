import React, { useState } from "react";
import { STUDIO_INFO } from "../data/studioData";
import { AppRoute } from "../router";
import "./Footer.css";

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  onOpenInquiry: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenInquiry,
}) => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="footer">
      <div className="container">
        <ul className="footer__top-links">
          <li>
            <a
              href={STUDIO_INFO.instagram}
              target="_blank"
              rel="noreferrer"
              className="footer__top-link"
            >
              <span>Instagram</span>
              <span>↗</span>
            </a>
          </li>
          <li>
            <a
              href={STUDIO_INFO.facebook}
              target="_blank"
              rel="noreferrer"
              className="footer__top-link"
            >
              <span>Facebook</span>
              <span>↗</span>
            </a>
          </li>
          <li>
            <a
              href={STUDIO_INFO.youtube}
              target="_blank"
              rel="noreferrer"
              className="footer__top-link"
            >
              <span>YouTube</span>
              <span>↗</span>
            </a>
          </li>
          <li>
            <button
              type="button"
              onClick={onOpenInquiry}
              className="footer__top-link"
            >
              <span>Get in Touch</span>
              <span>→</span>
            </button>
          </li>
        </ul>

        <div className="footer__columns">
          <div className="footer__col">
            <h3 className="footer__col-title">Services</h3>
            <ul className="footer__col-list">
              <li>
                <a
                  href="#/services/architectural-design"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: "services", slug: "architectural-design" });
                  }}
                >
                  Architectural Design
                </a>
              </li>
              <li>
                <a
                  href="#/services/engineering-structural-mep"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({
                      page: "services",
                      slug: "engineering-structural-mep",
                    });
                  }}
                >
                  Engineering — Structural &amp; MEP
                </a>
              </li>
              <li>
                <a
                  href="#/services/interior-design"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: "services", slug: "interior-design" });
                  }}
                >
                  Interior Design
                </a>
              </li>
              <li>
                <a
                  href="#/services/design-build"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: "services", slug: "design-build" });
                  }}
                >
                  Design &amp; Build Services
                </a>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__col-title">Studio &amp; Portfolio</h3>
            <ul className="footer__col-list">
              <li>
                <a
                  href="#/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: "about" });
                  }}
                >
                  About Richard Architecture Studio
                </a>
              </li>
              <li>
                <a
                  href="#/why-choose-us"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: "why-choose-us" });
                  }}
                >
                  Why Choose Us
                </a>
              </li>
              <li>
                <a
                  href="#/testimonials"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: "testimonials" });
                  }}
                >
                  Client Testimonials
                </a>
              </li>
              <li>
                <a
                  href="#/projects"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: "projects", category: "All" });
                  }}
                >
                  All 8 Project Typologies
                </a>
              </li>
              <li>
                <a
                  href="#/media"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: "media" });
                  }}
                >
                  Media &amp; Films
                </a>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__col-title">Tenkasi Studio</h3>
            <div className="footer__address">
              <p>{STUDIO_INFO.address}</p>
              <p style={{ marginTop: "8px" }}>
                <a href={`tel:${STUDIO_INFO.phoneMobile.replace(/\s+/g, "")}`}>
                  {STUDIO_INFO.phoneMobile}
                </a>{" "}
                ·{" "}
                <a href={`tel:${STUDIO_INFO.phoneLandline.replace(/\s+/g, "")}`}>
                  {STUDIO_INFO.phoneLandline}
                </a>
              </p>
              <p style={{ marginTop: "4px" }}>
                <a
                  href={STUDIO_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ textDecoration: "underline" }}
                >
                  View on Google Maps
                </a>
              </p>
            </div>
          </div>

          <div className="footer__newsletter">
            <div className="footer__newsletter-header">
              <span>Newsletter</span>
              <span className="footer__newsletter-dot" aria-hidden="true" />
            </div>
            {subscribed ? (
              <p className="footer__newsletter-confirm">
                Thank you — we&apos;ll share new architectural releases soon.
              </p>
            ) : (
              <form className="footer__newsletter-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  required
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="footer__newsletter-input"
                  aria-label="Email address for newsletter"
                />
                <button type="submit" className="footer__newsletter-submit">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="footer__bottom">
          <img
            src="/images/logo-white.svg"
            alt="Richard Architecture Studio"
            className="footer__logo"
          />
          <div className="footer__legal">
            <strong>{STUDIO_INFO.name}</strong>
            <span>
              © {new Date().getFullYear()} {STUDIO_INFO.name}. All rights
              reserved.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
