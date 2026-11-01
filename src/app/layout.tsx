import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Teanbris Studio | Data Collection & Annotation",
  description: "Quality-controlled data collection, annotation, and AI training data preparation from Teanbris Studio, Delhi, India.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="h-full antialiased"><body>{children}</body></html>;
}
