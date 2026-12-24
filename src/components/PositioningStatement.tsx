import React from "react";

export const PositioningStatement: React.FC = () => {
  return (
    <section
      className="reveal"
      style={{
        paddingBlock: "clamp(4.5rem, 8.5vw, 7.5rem)",
        paddingInline: "var(--gutter)",
        backgroundColor: "var(--color-canvas)",
      }}
    >
      <div
        style={{
          maxWidth: "var(--max-width-statement)",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <p className="editorial-statement" style={{ color: "var(--color-text)" }}>
          We design bespoke, architect-grade spaces{" "}
          <strong>and build them from concept to completion.</strong>
        </p>
      </div>
    </section>
  );
};
