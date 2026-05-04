import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "데이터 분석가 포트폴리오",
  description:
    "흩어진 데이터를 의사결정 가능한 구조로 바꾸고 실행과 개선까지 연결하는 데이터 분석가 포트폴리오입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
