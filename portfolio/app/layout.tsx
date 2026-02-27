import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eya Guirat — AI Engineer",
  description: "Portfolio d'Eya Guirat, AI Engineer & Data Scientist basée à Paris.",
  keywords: ["AI Engineer", "Data Scientist", "Machine Learning", "NLP", "LLM", "Paris"],
  authors: [{ name: "Eya Guirat" }],
  openGraph: {
    title: "Eya Guirat — AI Engineer",
    description: "AI Engineer & Data Scientist | MLOps | NLP | Computer Vision",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className="bg-[#0a0a0f] text-slate-200 antialiased">
        {children}
      </body>
    </html>
  );
}
