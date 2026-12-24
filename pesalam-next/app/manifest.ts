import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pesalam — Speak Tamil",
    short_name: "Pesalam",
    description: "Spoken Tamil for the Tamil diaspora, powered by Sarvam AI.",
    start_url: "/",
    display: "standalone",
    background_color: "#fffdf5",
    theme_color: "#58cc02",
  };
}
