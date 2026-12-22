import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shaahil Abraham | Senior Full Stack Engineer",
  description:
    "Portfolio of Shaahil Abraham, a Senior Java Full Stack Engineer in Brisbane.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
