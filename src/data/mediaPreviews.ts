const previews: Record<string, string> = {
  "/images/whoami.png": "/previews/portrait.webp",
  "/images/o.jpeg": "/previews/journey.webp",
  "/images/IMG_2578.JPG": "/previews/trail.webp",
  "/images/v.jpeg": "/previews/light.webp",
};

export function previewImage(source: string) {
  return previews[source] ?? source;
}
