import type { Metadata } from "next";
import DataAnalystPortfolio from "@/components/DataAnalystPortfolio";

export const metadata: Metadata = {
  title: "Home | 데이터 분석가 포트폴리오",
  description:
    "마케팅 실행 경험을 바탕으로 데이터 가공, 분석, 의사결정 지원까지 연결하는 데이터 분석가 포트폴리오입니다.",
};

export default function Home() {
  return <DataAnalystPortfolio />;
}
