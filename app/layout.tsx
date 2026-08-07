import type { Metadata } from "next";
import "./globals.css";

export function generateMetadata(): Metadata {
  const title = "DreamOmni3 — Scribble-based Editing and Generation";
  const description =
    "DreamOmni3 combines freehand scribbles, text, and reference images for precise image editing and controllable generation.";

  return {
    title,
    description,
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
    openGraph: {
      title,
      description,
      type: "website",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
