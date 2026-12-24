import React, { useEffect, useRef, useState } from "react";
import { PROCESS_STEPS } from "../data/studioData";
import "./ProcessSection.css";

export const ProcessSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    stepRefs.current.forEach((el, index) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(index);
            }
          });
        },
        {
          rootMargin: "-38% 0px -45% 0px",
          threshold: 0.1,
        }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const currentStep = PROCESS_STEPS[activeIndex] ?? PROCESS_STEPS[0];

  return (
    <section id="process" className="process-section">
      <div className="container process-section__inner">
        <div className="process-section__header">
          <span className="process-section__eyebrow">Our Process</span>
          <p className="editorial-statement process-section__headline">
            From first sketch <strong>to final handover.</strong>
          </p>
        </div>

        <div className="process-section__grid">
          <div className="process-section__steps">
            {PROCESS_STEPS.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={item.step}
                  ref={(el) => {
                    stepRefs.current[index] = el;
                  }}
                  type="button"
                  className={`process-step ${isActive ? "is-active" : ""}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <div className="process-step__row">
                    <span className="process-step__num">{item.step}</span>
                    <span className="process-step__title">{item.title}</span>
                  </div>
                  <p className="process-step__desc">{item.description}</p>
                </button>
              );
            })}
          </div>

          <div className="process-section__visual-col">
            <div className="process-section__sticky">
              <div className="process-section__image-card">
                {PROCESS_STEPS.map((item, index) => (
                  <img
                    key={item.step}
                    src={item.image}
                    alt={item.title}
                    className={`process-section__img ${
                      index === activeIndex ? "is-active" : ""
                    }`}
                  />
                ))}
                <div className="process-section__img-scrim" />
                <div className="process-section__img-meta">
                  <span className="process-section__img-badge">
                    Step {currentStep.step} · {currentStep.duration}
                  </span>
                  <p className="process-section__img-title">
                    {currentStep.title}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
