import React, { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import {
  ALL_PROJECT_CATEGORIES,
  SERVICES_LIST,
} from "../data/studioData";
import { AppRoute } from "../router";
import "./Navbar.css";

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onOpenInquiry: () => void;
}

type DropdownKey = "about" | "services" | "projects" | null;

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  onOpenInquiry,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);

  const isLightHeader = scrolled || currentRoute.page !== "home";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (route: AppRoute) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header
      className={`navbar ${isLightHeader ? "navbar--scrolled" : ""}`}
      onMouseLeave={() => setOpenDropdown(null)}
    >
      <div className="navbar__inner">
        <button
          type="button"
          className="navbar__logo"
          aria-label="Richard Architecture Studio Home"
          onClick={() => go({ page: "home" })}
        >
          <img
            src="/images/logo-white.svg"
            alt="Richard Architecture Studio"
            className="navbar__logo-img"
          />
        </button>

        <nav className="navbar__actions" aria-label="Primary Navigation">
          {/* About Dropdown */}
          <div
            className="navbar__dropdown-wrap"
            onMouseEnter={() => setOpenDropdown("about")}
          >
            <button
              type="button"
              className={`pill-btn ${
                isLightHeader ? "pill-btn--nav-light" : "pill-btn--translucent"
              }`}
              onClick={() =>
                setOpenDropdown((prev) => (prev === "about" ? null : "about"))
              }
            >
              Studio <ChevronDown size={14} />
            </button>
            {openDropdown === "about" && (
              <div className="navbar__menu">
                <button
                  type="button"
                  className="navbar__menu-item"
                  onClick={() => go({ page: "about" })}
                >
                  About Richard Architecture Studio
                </button>
                <button
                  type="button"
                  className="navbar__menu-item"
                  onClick={() => go({ page: "why-choose-us" })}
                >
                  Why Choose Us
                </button>
                <button
                  type="button"
                  className="navbar__menu-item"
                  onClick={() => go({ page: "testimonials" })}
                >
                  Client Testimonials
                </button>
              </div>
            )}
          </div>

          {/* Services Dropdown */}
          <div
            className="navbar__dropdown-wrap"
            onMouseEnter={() => setOpenDropdown("services")}
          >
            <button
              type="button"
              className={`pill-btn ${
                isLightHeader ? "pill-btn--nav-light" : "pill-btn--translucent"
              }`}
              onClick={() => go({ page: "services" })}
            >
              Services <ChevronDown size={14} />
            </button>
            {openDropdown === "services" && (
              <div className="navbar__menu">
                {SERVICES_LIST.map((srv) => (
                  <button
                    key={srv.slug}
                    type="button"
                    className="navbar__menu-item"
                    onClick={() =>
                      go({ page: "services", slug: srv.slug })
                    }
                  >
                    {srv.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Projects Dropdown */}
          <div
            className="navbar__dropdown-wrap"
            onMouseEnter={() => setOpenDropdown("projects")}
          >
            <button
              type="button"
              className={`pill-btn ${
                isLightHeader ? "pill-btn--nav-light" : "pill-btn--translucent"
              }`}
              onClick={() => go({ page: "projects", category: "All" })}
            >
              Projects <ChevronDown size={14} />
            </button>
            {openDropdown === "projects" && (
              <div className="navbar__menu navbar__menu--grid">
                <button
                  type="button"
                  className="navbar__menu-item"
                  onClick={() => go({ page: "projects", category: "All" })}
                >
                  All Projects
                </button>
                {ALL_PROJECT_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className="navbar__menu-item"
                    onClick={() => go({ page: "projects", category: cat })}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            className={`pill-btn ${
              isLightHeader ? "pill-btn--nav-light" : "pill-btn--translucent"
            }`}
            onClick={() => go({ page: "media" })}
          >
            Media
          </button>

          <button
            type="button"
            className="pill-btn pill-btn--primary"
            onClick={onOpenInquiry}
          >
            Start a Project
          </button>
        </nav>

        <button
          type="button"
          className="navbar__mobile-toggle"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="navbar__mobile-drawer">
          <button
            type="button"
            className="navbar__mobile-link"
            onClick={() => go({ page: "about" })}
          >
            About Richard Architecture Studio
          </button>
          <button
            type="button"
            className="navbar__mobile-link"
            onClick={() => go({ page: "why-choose-us" })}
          >
            Why Choose Us
          </button>
          <button
            type="button"
            className="navbar__mobile-link"
            onClick={() => go({ page: "testimonials" })}
          >
            Client Testimonials
          </button>
          <button
            type="button"
            className="navbar__mobile-link"
            onClick={() => go({ page: "services" })}
          >
            Services (Architecture, MEP, Interiors, Build)
          </button>
          <button
            type="button"
            className="navbar__mobile-link"
            onClick={() => go({ page: "projects", category: "All" })}
          >
            Projects (All 8 Typologies)
          </button>
          <button
            type="button"
            className="navbar__mobile-link"
            onClick={() => go({ page: "media" })}
          >
            Media
          </button>
          <button
            type="button"
            className="pill-btn pill-btn--primary"
            style={{ width: "100%", marginTop: "8px" }}
            onClick={() => {
              setMobileOpen(false);
              onOpenInquiry();
            }}
          >
            Start a Project
          </button>
        </div>
      )}
    </header>
  );
};
