export default function manifest() {
  return {
    name: "TechWebSid — Web Design & Full-Stack Development Studio",
    short_name: "TechWebSid",
    description:
      "High-performance Next.js websites, online stores, and custom web platforms engineered by Siddhartha Srivastava in India.",
    start_url: "/",
    display: "standalone",
    background_color: "#fafafa",
    theme_color: "#6938ef",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
