import type { Metadata } from "next";
import "./globals.css";
import "./theme.css";

// Set the saved palette before the first paint, including on a hard refresh.
const restoreTheme = `try {
  if (localStorage.getItem("teanbris-theme") === "light") {
    document.documentElement.dataset.theme = "light";
  }
} catch {}`;

export const metadata: Metadata = {
  icons: { icon: "/brand/teanbris-logo.png", apple: "/brand/teanbris-logo.png" },
  title: "Teanbris Studio | Data Collection & Annotation",
  description: "Teanbris Studio connects vendors, manages structured collection workflows, and delivers quality-checked voice, image, text and multimodal datasets. Based in Delhi, India.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: restoreTheme }} /></head>
      <body id="top">{children}</body>
    </html>
  );
}
