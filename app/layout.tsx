import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ruchir Verma — Performance & Reliability Leader",
  description:
    "Ruchir Verma is a performance and reliability leader working across observability, systems engineering, and technical leadership.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
