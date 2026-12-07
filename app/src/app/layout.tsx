import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Feed Me — Find a meal from what you have",
  description: "Add household ingredients and get a practical meal idea.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
