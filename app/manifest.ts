import type { MetadataRoute } from "next";

// Опис сайту для телефонів (додавання на головний екран) і пошуковиків.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Czas na Majstra — montaż mebli, złota rączka, remonty kosmetyczne",
    short_name: "Czas na Majstra",
    description: "Montaż mebli, złota rączka i remonty kosmetyczne w Warszawie.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    lang: "pl",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
