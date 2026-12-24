import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pesalam — Speak Tamil with family again",
  description:
    "Duolingo-style spoken Tamil for the Tamil diaspora: understand Amma, answer in Tamil. Powered by Sarvam AI voice.",
};
export const viewport: Viewport = { themeColor: "#58cc02", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
