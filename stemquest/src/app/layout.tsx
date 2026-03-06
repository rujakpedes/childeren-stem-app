import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "STEMQuest Kids - Learn Science, Tech, Engineering & Math!",
  description:
    "Interactive STEM education game for children ages 5-10. Daily challenges, fun quizzes, and exciting experiments!",
  keywords: [
    "STEM",
    "education",
    "kids",
    "science",
    "technology",
    "engineering",
    "math",
    "game",
    "learning",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#6C5CE7",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen gradient-bg">{children}</body>
    </html>
  );
}
