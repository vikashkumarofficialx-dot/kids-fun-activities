import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kids Fun Activities — India's Everyday Kids Activity Platform",
    short_name: "Kids Fun",
    description: "Play • Learn • Create • Explore — हर दिन कुछ नया सीखो, खेलो और बनाओ!",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFBF4",
    theme_color: "#1C2336",
    icons: [
      {
        src: "/icons/logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
