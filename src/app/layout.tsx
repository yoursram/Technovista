import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MISSION COMMAND 2K26 | Avengers Command Center",
  description: "A premium, cinematic Marvel-themed tech fest organized by VJ Data Questers. Step into the Stark Industries command portal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" data-scroll-behavior="smooth">
      <body className="bg-[#000000] text-[#E2E8F0] min-h-full font-switzer antialiased">
        {children}
      </body>
    </html>
  );
}
