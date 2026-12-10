import { PROFILE } from "./data/portfolioData.ts";

export const origin = "https://www.prashamsaa.com.np";
export const pages = {
  "/": {
    title: PROFILE.name + " · " + PROFILE.role,
    description: "Portfolio of Prashamsa Aryal · Final-year ECE student at Pulchowk Campus building network-security ML, RAG learning tools, real-time pose AI, and full-stack web systems.",
  },
  "/my-art": {
    title: "My Art · Prashamsa Aryal",
    description: "Explore Prashamsa Aryal’s personal sketchbook and artwork gallery.",
  },
};

export function pageSchema(path: keyof typeof pages) {
  const person = {
    "@type": "Person",
    "@id": origin + "/#person",
    name: PROFILE.name,
    url: origin + "/",
    jobTitle: PROFILE.role,
    sameAs: [PROFILE.github, PROFILE.linkedin, PROFILE.medium],
  };
  return {
    "@context": "https://schema.org",
    "@type": path === "/" ? "ProfilePage" : "CollectionPage",
    url: origin + path,
    name: pages[path].title,
    ...(path === "/" ? { mainEntity: person } : { author: person }),
  };
}
