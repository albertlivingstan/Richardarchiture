import React from "react";
import { DISCIPLINES_STRIP } from "../data/studioData";

export const DisciplinesStrip: React.FC = () => {
  return (
    <section
      className="container reveal"
      style={{
        paddingBlock: "clamp(3.5rem, 6.5vw, 5.5rem)",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          fontSize: "var(--text-body)",
          lineHeight: "var(--leading-body)",
          letterSpacing: "-0.3px",
          fontWeight: 400,
          color: "var(--color-muted-press)",
          marginBottom: "clamp(1.75rem, 3vw, 2.5rem)",
        }}
      >
        Core Disciplines
      </h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "clamp(1.5rem, 4vw, 3.5rem)",
        }}
      >
        {DISCIPLINES_STRIP.map((item) => (
          <span
            key={item}
            style={{
              fontSize: "clamp(0.8rem, 1.1vw, 0.95rem)",
              letterSpacing: "0.12em",
              fontWeight: 500,
              color: "var(--color-muted-press)",
              whiteSpace: "nowrap",
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
};
