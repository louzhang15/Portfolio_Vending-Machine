import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VEND-O-MATIC | Engineering Portfolio",
  description:
    "Interactive vending-machine portfolio for a Mechanical & Software Engineer. Select a project code to explore internships, aerospace, robotics, and AI projects.",
  openGraph: {
    title: "VEND-O-MATIC | Engineering Portfolio",
    description: "Browse engineering projects like selecting from a vending machine.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Work+Sans:wght@300;400;500;600&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="mechanical-dot-grid font-body text-on-background min-h-screen overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
