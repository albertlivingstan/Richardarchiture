import React from "react";
import { ArrowRight } from "lucide-react";
import { CLIENT_TESTIMONIALS } from "../data/studioData";
import { AppRoute } from "../router";

interface TestimonialsStripProps {
  onNavigate: (route: AppRoute) => void;
}

export const TestimonialsStrip: React.FC<TestimonialsStripProps> = ({
  onNavigate,
}) => {
  const featured = CLIENT_TESTIMONIALS.slice(0, 2);

  return (
    <section
      className="container reveal"
      style={{
        paddingTop: "clamp(1rem, 2vw, 2rem)",
        paddingBottom: "clamp(3.5rem, 6.5vw, 5.5rem)",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: "16px",
          marginBottom: "clamp(1.75rem, 3vw, 2.5rem)",
        }}
      >
        <div>
          <span className="subpage__eyebrow">Client Voices</span>
          <p className="editorial-statement">
            Trusted across <strong>homes and landmarks.</strong>
          </p>
        </div>

        <button
          type="button"
          className="pill-btn pill-btn--outline"
          onClick={() => onNavigate({ page: "testimonials" })}
        >
          All Testimonials <ArrowRight size={15} />
        </button>
      </div>

      <div className="testimonials-grid">
        {featured.map((item) => (
          <article key={item.id} className="testimonial-card">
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
    </section>
  );
};
