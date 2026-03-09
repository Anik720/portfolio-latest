import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Golam Kibria Anik — Senior Full Stack Engineer",
  description: "Results-driven Full Stack Engineer with 4.5+ years of experience building scalable, high-performance web applications.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
