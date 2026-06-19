import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Golam Kibria Anik — Senior Full Stack Engineer",
  description: "Results-driven Full Stack Engineer with 5+ years of experience building scalable, high-performance web applications. Expert in Django, React, Node.js, AWS cloud infrastructure.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
