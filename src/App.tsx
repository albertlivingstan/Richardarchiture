import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { PositioningStatement } from "./components/PositioningStatement";
import { RoomSwitcher } from "./components/RoomSwitcher";
import { Spatial3DShowcase } from "./components/Spatial3DShowcase";
import { DisciplinesStrip } from "./components/DisciplinesStrip";
import { ProjectGallery } from "./components/ProjectGallery";
import { FeatureMarquee } from "./components/FeatureMarquee";
import { ProcessSection } from "./components/ProcessSection";
import { StudioTrust } from "./components/StudioTrust";
import { TestimonialsStrip } from "./components/TestimonialsStrip";
import { ScrollProgress } from "./components/ScrollProgress";
import { ClosingCta } from "./components/ClosingCta";
import { Footer } from "./components/Footer";
import { InquiryModal } from "./components/InquiryModal";
import { ProjectLightbox } from "./components/ProjectLightbox";
import { AboutPage } from "./pages/AboutPage";
import { WhyChooseUsPage } from "./pages/WhyChooseUsPage";
import { TestimonialsPage } from "./pages/TestimonialsPage";
import { ServicesPage } from "./pages/ServicesPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { MediaPage } from "./pages/MediaPage";
import { ProjectItem } from "./data/studioData";
import { AppRoute, buildHash, parseHashRoute } from "./router";

export function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseHashRoute(window.location.hash)
  );
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = (next: AppRoute) => {
    const nextHash = buildHash(next);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setRoute(next);
  };

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [route]);

  return (
    <>
      <ScrollProgress />
      <Navbar
        currentRoute={route}
        onNavigate={navigate}
        onOpenInquiry={() => setInquiryOpen(true)}
      />

      <main>
        {route.page === "home" && (
          <div className="page-transition">
            <Hero onOpenInquiry={() => setInquiryOpen(true)} />
            <PositioningStatement />
            <RoomSwitcher />
            <Spatial3DShowcase onNavigate={navigate} />
            <DisciplinesStrip />
            <ProjectGallery
              onSelectProject={(proj) =>
                navigate({ page: "project-detail", id: proj.id })
              }
              onOpenInquiry={() => setInquiryOpen(true)}
            />
            <FeatureMarquee />
            <ProcessSection />
            <StudioTrust onOpenInquiry={() => setInquiryOpen(true)} />
            <TestimonialsStrip onNavigate={navigate} />
            <ClosingCta onOpenInquiry={() => setInquiryOpen(true)} />
          </div>
        )}

        {route.page === "about" && (
          <AboutPage onOpenInquiry={() => setInquiryOpen(true)} />
        )}

        {route.page === "why-choose-us" && (
          <WhyChooseUsPage onOpenInquiry={() => setInquiryOpen(true)} />
        )}

        {route.page === "testimonials" && (
          <TestimonialsPage onOpenInquiry={() => setInquiryOpen(true)} />
        )}

        {route.page === "services" && (
          <ServicesPage
            initialSlug={route.slug}
            onOpenInquiry={() => setInquiryOpen(true)}
          />
        )}

        {route.page === "projects" && (
          <ProjectsPage
            initialCategory={route.category}
            onSelectProject={(proj) =>
              navigate({ page: "project-detail", id: proj.id })
            }
            onOpenInquiry={() => setInquiryOpen(true)}
          />
        )}

        {route.page === "project-detail" && (
          <ProjectDetailPage
            projectId={route.id}
            onNavigate={navigate}
            onOpenInquiry={() => setInquiryOpen(true)}
          />
        )}

        {route.page === "media" && (
          <MediaPage onOpenInquiry={() => setInquiryOpen(true)} />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onOpenInquiry={() => setInquiryOpen(true)}
      />

      <InquiryModal
        open={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
      />
      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={() => setInquiryOpen(true)}
      />
    </>
  );
}

export default App;
