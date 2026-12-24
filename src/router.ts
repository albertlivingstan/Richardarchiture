import { ProjectCategory, ServiceSlug } from "./data/studioData";

export type AppRoute =
  | { page: "home" }
  | { page: "about" }
  | { page: "why-choose-us" }
  | { page: "testimonials" }
  | { page: "media" }
  | { page: "services"; slug?: ServiceSlug }
  | { page: "projects"; category?: ProjectCategory | "All" }
  | { page: "project-detail"; id: string };

export function parseHashRoute(hash: string): AppRoute {
  const clean = hash.replace(/^#\/?/, "").trim();
  if (!clean || clean === "top") return { page: "home" };

  const [segment, sub] = clean.split("/");

  if (segment === "about") return { page: "about" };
  if (segment === "why-choose-us") return { page: "why-choose-us" };
  if (segment === "testimonials") return { page: "testimonials" };
  if (segment === "media") return { page: "media" };
  if (segment === "services") {
    return { page: "services", slug: sub as ServiceSlug | undefined };
  }
  if (segment === "projects") {
    return {
      page: "projects",
      category: (sub as ProjectCategory | "All") || "All",
    };
  }
  if (segment === "project" && sub) {
    return { page: "project-detail", id: sub };
  }

  return { page: "home" };
}

export function buildHash(route: AppRoute): string {
  switch (route.page) {
    case "home":
      return "#/";
    case "about":
      return "#/about";
    case "why-choose-us":
      return "#/why-choose-us";
    case "testimonials":
      return "#/testimonials";
    case "media":
      return "#/media";
    case "services":
      return route.slug ? `#/services/${route.slug}` : "#/services";
    case "projects":
      return route.category && route.category !== "All"
        ? `#/projects/${route.category}`
        : "#/projects";
    case "project-detail":
      return `#/project/${route.id}`;
  }
}
