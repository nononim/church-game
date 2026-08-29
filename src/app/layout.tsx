import type { Metadata } from "next";
import "./globals.css";
import "./override.css";

export const metadata: Metadata = {
  title: "Church Game | 함께하는 교회 레크리에이션",
  description: "QR로 함께 참여하는 실시간 교회 게임",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
