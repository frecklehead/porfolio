/** @type {import('next').NextConfig} */
const sections = ["projects", "skills", "about", "achievements", "volunteering", "blog", "contact"];

const nextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  // These used to be standalone pages; they are now sections of the home page.
  async redirects() {
    return sections.map((s) => ({
      source: `/${s}`,
      destination: `/#${s === "volunteering" ? "achievements" : s}`,
      permanent: false,
    }));
  },
};

export default nextConfig;
