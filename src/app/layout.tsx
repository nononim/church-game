import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Church Game",
  description: "A game for church communities.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
