import React, { useEffect, useState } from "react";
import { X, Phone, MapPin, CheckCircle2, MessageCircle } from "lucide-react";
import { STUDIO_INFO } from "../data/studioData";
import "./Modals.css";

interface InquiryModalProps {
  open: boolean;
  onClose: () => void;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({ open, onClose }) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState("Residential Villa");
  const [areaRange, setAreaRange] = useState("2,000 – 5,000 Sq.ft");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName("");
    setPhone("");
    setNotes("");
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Start a Project with Richard Architecture Studio"
      onClick={resetAndClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={resetAndClose}
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {submitted ? (
          <div className="modal-success">
            <CheckCircle2 size={36} strokeWidth={1.5} />
            <h2 className="editorial-statement" style={{ fontSize: "28px", lineHeight: "34px" }}>
              Thank you, <strong>{name || "we've received your brief."}</strong>
            </h2>
            <p className="modal-subtext">
              Ar. Nikhil Richard&apos;s studio team will reach out shortly to
              schedule your initial consultation.
            </p>
            <button
              type="button"
              className="pill-btn pill-btn--primary"
              onClick={resetAndClose}
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <span className="modal-eyebrow">{STUDIO_INFO.name}</span>
            <h2 className="editorial-statement modal-title">
              Start a <strong>project with us.</strong>
            </h2>
            <p className="modal-subtext">
              Share your site location and requirements, or call our Tenkasi
              studio directly.
            </p>

            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="modal-field">
                <label htmlFor="inq-name">Your Name</label>
                <input
                  id="inq-name"
                  type="text"
                  required
                  placeholder="e.g. Karthik Sundaram"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="modal-row">
                <div className="modal-field">
                  <label htmlFor="inq-phone">Phone / WhatsApp</label>
                  <input
                    id="inq-phone"
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div className="modal-field">
                  <label htmlFor="inq-type">Project Type</label>
                  <select
                    id="inq-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                  >
                    <option>Residential Villa</option>
                    <option>Commercial Building</option>
                    <option>Interior Architecture</option>
                    <option>Design &amp; Build (Turnkey)</option>
                    <option>Healthcare / Institutional</option>
                  </select>
                </div>
              </div>

              <div className="modal-field">
                <label htmlFor="inq-area">Estimated Built-up Area</label>
                <select
                  id="inq-area"
                  value={areaRange}
                  onChange={(e) => setAreaRange(e.target.value)}
                >
                  <option>Under 2,000 Sq.ft</option>
                  <option>2,000 – 5,000 Sq.ft</option>
                  <option>5,000 – 10,000 Sq.ft</option>
                  <option>10,000+ Sq.ft (Commercial / Institutional)</option>
                </select>
              </div>

              <div className="modal-field">
                <label htmlFor="inq-notes">Project Brief &amp; Location</label>
                <textarea
                  id="inq-notes"
                  rows={3}
                  placeholder="Plot size, location, timeline, or ideas..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="pill-btn pill-btn--primary"
                style={{ width: "100%", paddingBlock: "14px" }}
              >
                Request Consultation
              </button>
            </form>

            <div className="modal-direct">
              <a href={`tel:${STUDIO_INFO.phoneMobile.replace(/\s+/g, "")}`}>
                <Phone size={14} /> {STUDIO_INFO.phoneMobile}
              </a>
              <a href={STUDIO_INFO.whatsappUrl} target="_blank" rel="noreferrer">
                <MessageCircle size={14} /> WhatsApp
              </a>
              <a href={STUDIO_INFO.mapsUrl} target="_blank" rel="noreferrer">
                <MapPin size={14} /> Tenkasi Studio
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
