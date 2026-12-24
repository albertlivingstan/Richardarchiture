import React, { useEffect, useState } from "react";
import { HERO_SLIDES, STUDIO_INFO } from "../data/studioData";
import "./Hero.css";

interface HeroProps {
  onOpenInquiry: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenInquiry }) => {
  const [offsetY, setOffsetY] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < 1100) {
        setOffsetY(window.scrollY * 0.22);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="top" className="hero">
      <div
        className="hero__media"
        style={{ transform: `translate3d(0, ${offsetY}px, 0)` }}
      >
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.image}
            alt={slide.label}
            className={`hero__img ${idx === activeSlide ? "is-active" : ""}`}
          />
        ))}
      </div>
      <div className="hero__scrim" />

      <div className="hero__content container">
        <div className="hero__main">
          <span className="hero__eyebrow">
            {HERO_SLIDES[activeSlide].label}
          </span>
          <h1 className="hero__headline editorial-statement">
            {STUDIO_INFO.taglinePrefix}{" "}
            <strong>{STUDIO_INFO.taglineBold}</strong>
          </h1>
          <p className="hero__subline">
            Architecture · Structural &amp; MEP · Interiors · Design &amp; Build
            — Tenkasi
          </p>

          <div className="hero__cta-row">
            <a href="#projects" className="pill-btn pill-btn--light">
              Explore Projects
            </a>
            <button
              type="button"
              className="pill-btn pill-btn--primary"
              onClick={onOpenInquiry}
            >
              Start a Project
            </button>
          </div>
        </div>

        <div className="hero__dots" role="tablist" aria-label="Hero Slides">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={idx === activeSlide}
              aria-label={`Show ${slide.label}`}
              className={`hero__dot ${idx === activeSlide ? "is-active" : ""}`}
              onClick={() => setActiveSlide(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
