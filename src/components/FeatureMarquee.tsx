import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FEATURE_CARDS } from "../data/studioData";
import "./FeatureMarquee.css";

export const FeatureMarquee: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: number) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: dir * 400,
      behavior: "smooth",
    });
  };

  return (
    <section id="craft" className="marquee-section reveal">
      <div className="marquee-section__top container">
        <p className="editorial-statement marquee-section__heading">
          Every detail considered, <strong>built with precision.</strong>
        </p>

        <div className="marquee-section__arrows">
          <button
            type="button"
            className="marquee-section__arrow"
            aria-label="Scroll features left"
            onClick={() => scrollByCard(-1)}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            className="marquee-section__arrow"
            aria-label="Scroll features right"
            onClick={() => scrollByCard(1)}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div ref={trackRef} className="marquee-section__viewport">
        <div className="marquee-section__track">
          {[...FEATURE_CARDS, ...FEATURE_CARDS].map((card, idx) => (
            <article
              key={`${card.id}-${idx}`}
              className="feature-card"
            >
              <img
                src={card.image}
                alt={card.caption}
                className="feature-card__img"
                loading="lazy"
              />
              <div className="feature-card__scrim" />
              <div className="feature-card__body">
                <span className="feature-card__tag">{card.tag}</span>
                <p className="feature-card__caption">{card.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
