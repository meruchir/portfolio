import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ruchir — Performance Engineer & Technical Lead",
  description:
    "Staff-level performance engineering, systems thinking, and technical leadership. Selected work across AI, developer tooling, and machine learning.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
