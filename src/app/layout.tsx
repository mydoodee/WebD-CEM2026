import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "D-CEM COMPANY",
  description: "Architecture, Civil, BIM Services",
  icons: {
    icon: "/icon.jpg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Prompt:wght@300;400;500;600;700&family=Rajdhani:wght@400;500;600;700&family=Barlow:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
