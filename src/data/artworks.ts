export type ArtworkItem = {
  id: string;
  title: string;
  medium: string;
  year: string;
  type: "image" | "video";
  src?: string;
  poster?: string;
  aspect: "portrait" | "landscape" | "square" | "tall";
  placeholderBg?: string;
};

/**
 * Add your paintings, sketches, and studio videos here.
 * Drop files into `public/images/my-art/` or `public/videos/my-art/`
 * and reference them as `/images/my-art/your-file.jpg`.
 */
export const ARTWORKS: ArtworkItem[] = [
  {
    id: "art-01",
    title: "Self-portrait study",
    medium: "Digital / Photography",
    year: "2026",
    type: "image",
    src: "/images/whoami.png",
    aspect: "portrait",
  },
  {
    id: "art-02",
    title: "Studio process clip",
    medium: "Studio timelapse",
    year: "2026",
    type: "video",
    src: "/videos/built-by-her.mp4",
    poster: "/videos/built-by-her-poster.jpg",
    aspect: "landscape",
  },
  {
    id: "art-03",
    title: "Canvas 01 · Add your painting",
    medium: "Acrylic on canvas",
    year: "2026",
    type: "image",
    aspect: "tall",
    placeholderBg: "#14120f",
  },
  {
    id: "art-04",
    title: "High-altitude light",
    medium: "35mm / Travel study",
    year: "2025",
    type: "image",
    src: "/images/IMG_2578.JPG",
    aspect: "portrait",
  },
  {
    id: "art-05",
    title: "Texture study",
    medium: "Mixed media",
    year: "2026",
    type: "image",
    src: "/images/o.jpeg",
    aspect: "square",
  },
  {
    id: "art-06",
    title: "Palette & pigments",
    medium: "Gouache study",
    year: "2026",
    type: "image",
    aspect: "landscape",
    placeholderBg: "#e7decb",
  },
  {
    id: "art-07",
    title: "Warm light study",
    medium: "Oil on board",
    year: "2025",
    type: "image",
    src: "/images/v.jpeg",
    aspect: "tall",
  },
  {
    id: "art-08",
    title: "Canvas 02 · Add your art",
    medium: "Watercolor",
    year: "2026",
    type: "image",
    aspect: "portrait",
    placeholderBg: "#f2e5c6",
  },
  {
    id: "art-09",
    title: "Studio reel",
    medium: "Short film",
    year: "2026",
    type: "video",
    src: "/videos/skills/frontend.mp4",
    poster: "/previews/frontend.webp",
    aspect: "landscape",
  },
  {
    id: "art-10",
    title: "Sketchbook page",
    medium: "Ink & wash",
    year: "2026",
    type: "image",
    aspect: "portrait",
    placeholderBg: "#e9e4fb",
  },
  {
    id: "art-11",
    title: "Brushwork reel",
    medium: "Process video",
    year: "2026",
    type: "video",
    src: "/videos/skills/ai-ml.mp4",
    poster: "/previews/ai-ml.webp",
    aspect: "tall",
  },
  {
    id: "art-12",
    title: "Canvas 03 · Add your art",
    medium: "Oil pastel",
    year: "2026",
    type: "image",
    aspect: "square",
    placeholderBg: "#fdeba3",
  },
];
