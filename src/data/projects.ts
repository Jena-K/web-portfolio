export type Project = {
  slug: string;
  company: string;
  period: string;
  type: "featured" | "archive";
  summary: string;
  problem: string;
  role: string;
  outcome: string;
  tags: string[];
  images: string[];
  sections?: {
    background: string;
    problem: string;
    myRole: string[];
    data: string[];
    approach: string[];
    outcome: string[];
    learned: string;
  };
};

export const featuredProjects: Project[] = [
  {
    slug: "gold-company",
    company: "골드앤컴퍼니",
    period: "2026.01 - 2026.04",
    type: "featured",
    summary: "전환 데이터 구조를 재설계하고 Growth KPI와 13단계 퍼널을 구축한 프로젝트",
    problem: "UTM 유실과 GA4 전환 데이터 단절로 유입부터 튜토리얼 완료까지의 흐름을 일관되게 설명하기 어려웠습니다.",
    role: "dataLayer, GA4, GTM 이벤트 구조를 설계하고 DB 데이터와 GA4 데이터를 결합해 전환 판단 기준을 정리했습니다.",
    outcome: "튜토리얼 전환율을 38%에서 56%로 개선하는 데 필요한 병목 구간과 실행 우선순위를 제시했습니다.",
    tags: ["GA4", "GTM", "dataLayer", "KPI", "Funnel", "Looker Studio"],
    images: [
      "/portfolio-assets/goldcompany_overview_dashboard.jpg",
      "/portfolio-assets/goldcompany_funnel_dashboard.jpg"
    ],
    sections: {
      background: "금 기반 서비스의 회원가입, 거래 신청, 튜토리얼 참여 데이터를 하나의 흐름으로 해석해야 했습니다. 마케팅 유입과 서비스 내 행동이 분리되어 있어 실행팀이 같은 기준으로 성과를 보기 어려운 상태였습니다.",
      problem: "UTM 값이 유실되고 이벤트 정의가 불명확해 캠페인별 전환과 서비스 내 행동을 연결하기 어려웠습니다. 단일 지표보다 단계별 퍼널 기준을 먼저 정렬해야 했습니다.",
      myRole: [
        "dataLayer 이벤트 명세와 GA4 이벤트 구조 설계",
        "GTM 기반 이벤트 구현 기준 정리",
        "DB 데이터와 GA4 데이터를 결합한 분석 기준 설계",
        "KPI 정의와 13단계 퍼널 구조화",
        "Looker Studio 대시보드 구축"
      ],
      data: [
        "UTM 파라미터 및 캠페인 유입 데이터",
        "GA4 이벤트와 사용자 행동 데이터",
        "회원가입, 거래 신청, MY 등록, 튜토리얼 참여 관련 DB 데이터"
      ],
      approach: [
        "유입, 가입, 주요 행동, 전환을 하나의 단계 흐름으로 재정의했습니다.",
        "이벤트명, 파라미터, 수집 목적을 문서화해 데이터 유실 가능성을 줄였습니다.",
        "각 단계별 이탈과 전환을 비교할 수 있도록 13단계 퍼널을 설계했습니다.",
        "운영자가 주간으로 판단할 수 있는 대시보드 뷰를 구성했습니다."
      ],
      outcome: [
        "전환 흐름을 캠페인, 이벤트, DB 기준으로 함께 볼 수 있는 구조를 만들었습니다.",
        "튜토리얼 전환율을 38%에서 56%로 개선하는 데 필요한 병목 구간을 확인했습니다.",
        "광고 운영, 서비스 개선, 리포팅 기준이 같은 KPI 체계로 연결되었습니다."
      ],
      learned: "데이터 분석은 수치 계산보다 먼저 판단 가능한 구조를 만드는 일이라는 점을 다시 확인했습니다. 이벤트 구조가 정리되어야 분석 결과도 실행으로 이어질 수 있었습니다."
    }
  },
  {
    slug: "gadget-korea",
    company: "가제트코리아",
    period: "2024.05 - 2025.01",
    type: "featured",
    summary: "매출, 쿠폰, 제휴, 어필리에이트 데이터를 통합해 수익성 판단 기준을 재설계한 프로젝트",
    problem: "총매출 중심 집계만으로는 쿠폰, 제휴, 채널별 수익성을 판단하기 어려웠습니다.",
    role: "SQL 기반 분석 데이터셋을 구축하고 국가, 채널, 시즌 기준의 매출 및 쿠폰 분석 구조를 설계했습니다.",
    outcome: "수익성 KPI를 재정의하고 Python 기반 경쟁사 리뷰 분석을 통해 서비스 USP 기획에 활용할 근거를 만들었습니다.",
    tags: ["SQL", "Python", "Metabase", "Looker Studio", "Revenue", "Review Analysis"],
    images: [
      "/portfolio-assets/gadget_revenue_dashboard.png",
      "/portfolio-assets/gadget_coupon_dashboard.png",
      "/portfolio-assets/gadget_review_crawling.png",
      "/portfolio-assets/gadget_travel_association_crawling.png",
      "/portfolio-assets/global_mid_funnel_conversion_analysis.png",
      "/portfolio-assets/global_weekday_engagement_analysis.png"
    ],
    sections: {
      background: "해외 여행 eSIM 상품 운영에서 국가, 채널, 시즌, 쿠폰, 제휴 기준의 성과를 함께 해석해야 했습니다. 단순 매출보다 실제 수익성과 운영 우선순위를 판단하는 기준이 필요했습니다.",
      problem: "매출, 쿠폰, 제휴, 어필리에이트 데이터가 분리되어 있어 어떤 국가와 채널이 수익성에 기여하는지 보기 어려웠습니다. 경쟁사 리뷰와 제휴 후보 데이터도 반복 수집에 의존했습니다.",
      myRole: [
        "매출, 쿠폰, 제휴, 어필리에이트 데이터 통합",
        "SQL 기반 분석 데이터셋 구축",
        "수익성 KPI 재설계",
        "국가, 채널, 시즌 기준 분석 구조 설계",
        "Python 기반 경쟁사 리뷰 및 제휴 후보 수집 분석"
      ],
      data: [
        "주문 및 결제 데이터",
        "쿠폰 사용 금액과 할인 정책 데이터",
        "제휴 및 어필리에이트 채널 데이터",
        "Trustpilot 등 경쟁사 리뷰 데이터",
        "국가와 요일별 퍼널 및 engagement 데이터"
      ],
      approach: [
        "총매출 중심의 관점을 결제금액, 쿠폰 비용, 채널 기여 기준으로 분해했습니다.",
        "SQL로 반복 조회 가능한 분석 데이터셋을 만들고 BI 대시보드에 연결했습니다.",
        "국가, 시즌, 채널 조합별로 성과를 비교할 수 있는 구조를 만들었습니다.",
        "Python으로 리뷰와 제휴 후보 정보를 수집해 서비스 기획과 영업 후보 탐색에 활용했습니다."
      ],
      outcome: [
        "매출과 비용을 함께 보는 수익성 KPI 기준을 정리했습니다.",
        "쿠폰과 채널별 성과를 분리해 운영 의사결정에 활용할 수 있게 했습니다.",
        "경쟁사 리뷰 분석을 통해 고객 불만과 서비스 USP 후보를 도출했습니다."
      ],
      learned: "매출 분석은 매출액을 보는 것에서 끝나지 않았습니다. 비용, 채널, 국가, 시즌을 함께 구조화해야 실제 운영 판단에 쓰이는 지표가 됩니다."
    }
  },
  {
    slug: "ykg",
    company: "와이케이지",
    period: "2022.04 - 2023.03",
    type: "featured",
    summary: "사용자 행동 데이터와 광고 성과를 연결해 UX와 캠페인 운영을 개선한 프로젝트",
    problem: "상세페이지 내 이탈 구간과 탐색 병목을 행동 데이터로 확인하고, 광고 소재별 성과 차이를 비교할 필요가 있었습니다.",
    role: "Clarity 기반 UX 분석, 상세페이지 구조 개선, 광고 A/B 테스트 설계, 주문 데이터 리포팅 자동화를 수행했습니다.",
    outcome: "CTR 약 3% 수준의 광고 성과를 확인하고 주문 데이터 수집, 정제, 리포팅 흐름을 자동화했습니다.",
    tags: ["Clarity", "UX", "A/B Test", "Python", "CTR", "Reporting"],
    images: ["/portfolio-assets/ykg_naver_gfa_report.png"],
    sections: {
      background: "마케팅 실행 과정에서 상세페이지 탐색 흐름, 광고 소재 성과, 주문 데이터를 함께 확인해야 했습니다. 실행 결과를 다음 테스트와 운영 개선으로 연결하는 체계가 필요했습니다.",
      problem: "상세페이지 안에서 사용자가 어디에서 이탈하는지 명확하지 않았고, 광고 소재별 성과 비교도 리포트 단위로 정리되어야 했습니다. 주문 데이터는 반복 정제 작업이 많았습니다.",
      myRole: [
        "Microsoft Clarity 기반 사용자 행동 분석",
        "상세페이지 탐색 구조 개선",
        "광고 A/B 테스트 설계와 성과 비교",
        "주문 데이터 수집, 정제, 통합",
        "반복 리포팅 자동화"
      ],
      data: [
        "Clarity 세션, 스크롤, 클릭 행동 데이터",
        "네이버 GFA 광고 성과 데이터",
        "주문 및 매출 데이터",
        "소재, 메시지, 캠페인 운영 데이터"
      ],
      approach: [
        "세션 리플레이와 히트맵으로 상세페이지의 탐색 병목을 찾았습니다.",
        "이탈 구간을 기준으로 페이지 정보 구조와 CTA 배치를 개선했습니다.",
        "광고 소재별 CTR과 목적을 비교해 다음 운영 방향을 정리했습니다.",
        "주문 데이터 수집과 정제 과정을 자동화해 반복 리포팅 시간을 줄였습니다."
      ],
      outcome: [
        "광고 A/B 테스트에서 CTR 약 3% 수준의 성과를 확인했습니다.",
        "상세페이지 탐색 구조 개선의 근거를 행동 데이터로 설명할 수 있게 했습니다.",
        "주문 데이터 리포팅 과정을 자동화해 반복 업무를 줄였습니다."
      ],
      learned: "UX 분석과 광고 분석은 분리된 일이 아니었습니다. 사용자가 페이지에서 어떻게 움직이는지를 알아야 광고 메시지와 랜딩 흐름을 함께 개선할 수 있었습니다."
    }
  }
];

export const archiveProjects: Project[] = [
  {
    slug: "bek-studio",
    company: "비이케이스튜디오",
    period: "2021.10 - 2022.04",
    type: "archive",
    summary: "시장, 소비자, 주문 데이터를 기반으로 마케팅 전략과 채널 믹스 방향을 정리했습니다.",
    problem: "타깃 소비자와 캠페인 실행 방향을 데이터로 설명할 기준이 필요했습니다.",
    role: "시장 리서치, 소비자 분석, 주문 데이터 분석, 미디어믹스 전략 정리를 담당했습니다.",
    outcome: "타깃 고객 정의와 채널 운영 방향을 구체화했습니다.",
    tags: ["Market Research", "Consumer Analysis", "Campaign"]
  },
  {
    slug: "code-public",
    company: "코드퍼블릭",
    period: "2019.05 - 2020.10",
    type: "archive",
    summary: "GA 기반 사용자 행동 분석과 주문 데이터 정리로 운영 리포팅 체계를 만들었습니다.",
    problem: "유입부터 구매까지의 행동 흐름과 주문 데이터 관리 기준이 부족했습니다.",
    role: "Google Analytics 도입, Spreadsheet 기반 주문 데이터 정리, UX와 콘텐츠 개선을 수행했습니다.",
    outcome: "반복 운영 업무를 데이터 기반으로 정리하고 개선 근거를 만들었습니다.",
    tags: ["Google Analytics", "Spreadsheet", "Operation", "UX"]
  },
  {
    slug: "supporting-work",
    company: "Supporting Work",
    period: "Selected Work",
    type: "archive",
    summary: "시장/소비자 분석, 와디즈 주문 분석, 타겟팅 플로우 설계, 경쟁사 리뷰 분석, 리포팅 자동화 작업입니다.",
    problem: "반복되는 분석 요청을 일회성 산출물이 아니라 실행 가능한 판단 기준으로 정리할 필요가 있었습니다.",
    role: "데이터 수집, 정제, 분석 구조 설계, 리포팅 자동화를 수행했습니다.",
    outcome: "마케팅 실행, 상품 기획, 캠페인 운영에 활용할 수 있는 분석 산출물을 만들었습니다.",
    tags: ["Automation", "Targeting", "Review Analysis", "Reporting"]
  }
];

export const allProjects = [...featuredProjects, ...archiveProjects];

export const evidenceItems = [
  {
    project: "골드앤컴퍼니",
    title: "Daily Dashboard",
    description: "회원가입, 거래 신청, MY 등록, 튜토리얼 참여 등 주요 지표를 한 화면에서 모니터링하는 대시보드",
    image: "/portfolio-assets/goldcompany_overview_dashboard.jpg",
    tags: ["GA4", "DB", "KPI"]
  },
  {
    project: "골드앤컴퍼니",
    title: "Funnel Detail Chart",
    description: "금 판매 퍼널 단계별 전환과 병목 구간을 확인하기 위한 상세 차트",
    image: "/portfolio-assets/goldcompany_funnel_dashboard.jpg",
    tags: ["Funnel", "Conversion"]
  },
  {
    project: "가제트코리아",
    title: "Revenue Dashboard",
    description: "월별 매출, 판매 개수, 채널별 매출, 파트너별 비중을 비교하는 수익성 대시보드",
    image: "/portfolio-assets/gadget_revenue_dashboard.png",
    tags: ["Revenue", "BI"]
  },
  {
    project: "가제트코리아",
    title: "Coupon Dashboard",
    description: "쿠폰 사용 금액, 결제 금액, 쿠폰별 사용 비중을 분석하는 운영 대시보드",
    image: "/portfolio-assets/gadget_coupon_dashboard.png",
    tags: ["Coupon", "Profitability"]
  },
  {
    project: "가제트코리아",
    title: "Competitor Review Crawling",
    description: "경쟁사 리뷰를 수집, 정제해 고객 불만과 서비스 USP 후보를 도출한 분석 산출물",
    image: "/portfolio-assets/gadget_review_crawling.png",
    tags: ["Python", "Review"]
  },
  {
    project: "가제트코리아",
    title: "Travel Association Crawling",
    description: "제휴 후보 탐색을 위해 여행협회 회원사 정보를 수집하고 구조화한 산출물",
    image: "/portfolio-assets/gadget_travel_association_crawling.png",
    tags: ["Python", "Partnership"]
  },
  {
    project: "가제트코리아",
    title: "Mid Funnel Conversion Analysis",
    description: "국가와 구간별 중간 퍼널 전환율 차이를 비교한 통계 분석 결과",
    image: "/portfolio-assets/global_mid_funnel_conversion_analysis.png",
    tags: ["Funnel", "Statistics"]
  },
  {
    project: "가제트코리아",
    title: "Weekday Engagement Analysis",
    description: "국가별 요일 효과와 engagement 차이를 비교한 통계 분석 결과",
    image: "/portfolio-assets/global_weekday_engagement_analysis.png",
    tags: ["Engagement", "Statistics"]
  },
  {
    project: "와이케이지",
    title: "Naver GFA Report",
    description: "광고 예산, 소재, 매체, 운영 목적과 성과를 정리한 캠페인 리포트",
    image: "/portfolio-assets/ykg_naver_gfa_report.png",
    tags: ["Naver GFA", "A/B Test"]
  }
];
