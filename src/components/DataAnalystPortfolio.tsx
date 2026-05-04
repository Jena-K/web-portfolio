"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  BarChart3,
  Bot,
  BriefcaseBusiness,
  CheckCircle2,
  Database,
  ExternalLink,
  GraduationCap,
  Mail,
  Network,
  PieChart,
  Search,
  Target,
  Workflow,
} from "lucide-react";

const ACCENT = "#B45309";
const ACCENT_HOVER = "#9A3412";
const RESUME_URL =
  "https://portfoliochanmi.notion.site/356e54a2158a8101a76fdccfc68e2383?source=copy_link";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Framework", href: "#framework" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Evidence", href: "#evidence-gallery" },
  { label: "Artifacts", href: "#artifacts" },
  { label: "Dashboards", href: "#dashboards-reports" },
  { label: "Skills", href: "#skills" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

const heroStats = [
  { label: "총 경력", value: "4년 2개월", icon: BriefcaseBusiness },
  { label: "학력", value: "데이터사이언스 석사", icon: GraduationCap },
  { label: "자격", value: "ADsP", icon: Award },
];

const frameworkSteps = [
  {
    step: "01",
    title: "Data Collection Structure",
    description:
      "UTM, GA4, GTM, DB, 주문 데이터를 기준으로 수집 구조를 정리하고 데이터 단절을 줄입니다.",
    icon: Database,
  },
  {
    step: "02",
    title: "Dataset & KPI Design",
    description:
      "상품군, 국가, 채널, 퍼널 단계, 쿠폰, 제휴 기준으로 분석 데이터셋과 KPI를 설계합니다.",
    icon: Network,
  },
  {
    step: "03",
    title: "Analysis & Reporting",
    description:
      "퍼널, 매출, 캠페인, 사용자 행동 데이터를 분석하고 대시보드와 리포트로 시각화합니다.",
    icon: BarChart3,
  },
  {
    step: "04",
    title: "Decision & Execution Support",
    description:
      "인사이트를 UX 개선, 광고 운영, 서비스 USP, 반복 업무 자동화로 연결합니다.",
    icon: Workflow,
  },
];

const caseStudies = [
  {
    company: "골드앤컴퍼니",
    title: "전환 데이터 구조 재설계와 Growth KPI 체계 구축",
    problem: "UTM 유실과 전환 데이터 단절로 서비스 유입 이후 행동 흐름을 설명하기 어려웠습니다.",
    role: "dataLayer, GA4, GTM 이벤트 구조를 설계하고 DB + GA4 데이터를 결합해 13단계 퍼널과 Looker Studio 대시보드를 구축했습니다.",
    outcome: "튜토리얼 전환율 38%에서 56%로 개선",
    tags: ["GA4", "GTM", "dataLayer", "KPI", "Funnel"],
  },
  {
    company: "가제트코리아",
    title: "매출·쿠폰·제휴 데이터 통합 분석 체계 구축",
    problem: "총매출 중심 집계만으로는 쿠폰, 제휴, 어필리에이트가 수익성에 미치는 영향을 판단하기 어려웠습니다.",
    role: "SQL 기반 분석 데이터셋을 만들고 국가, 채널, 시즌 기준으로 수익성 KPI와 분석 구조를 재설계했습니다.",
    outcome: "Python으로 경쟁사 리뷰 약 600건을 분석해 서비스 USP 기획에 반영",
    tags: ["SQL", "Python", "Revenue", "Metabase", "Review Analysis"],
  },
  {
    company: "와이케이지",
    title: "사용자 행동 분석 기반 UX·광고 효율 개선",
    problem: "상세페이지 탐색 구조와 이탈 구간을 행동 데이터로 확인하고 광고 소재별 성과를 비교할 필요가 있었습니다.",
    role: "Clarity 기반 UX 분석, 상세페이지 구조 개선, 광고 A/B 테스트, 주문 데이터 정제와 리포팅 자동화를 수행했습니다.",
    outcome: "CTR 약 3% 수준의 광고 성과를 확인하고 운영 기준을 정리",
    tags: ["Clarity", "UX", "A/B Test", "Python", "Naver GFA"],
  },
];

const archiveProjects = [
  "비이케이스튜디오",
  "코드퍼블릭",
  "시장/소비자 분석",
  "와디즈 주문 분석",
  "타겟팅 플로우 설계",
  "유튜버/미디어믹스 전략",
  "경쟁사 리뷰 분석",
  "리포팅 자동화",
];

const evidenceItems = [
  {
    project: "골드앤컴퍼니",
    title: "Daily Dashboard",
    description: "회원가입, 거래 신청, MY 등록, 혜택 참여, 활성 사용자 등 주요 지표 모니터링",
    purpose: "서비스 전반의 주간 성과와 핵심 행동 지표를 한 화면에서 확인",
    image: "/portfolio-assets/goldcompany_overview_dashboard.jpg",
    tags: ["GA4", "DB", "Dashboard", "KPI"],
  },
  {
    project: "골드앤컴퍼니",
    title: "Funnel Detail Chart",
    description: "금 판매 퍼널 단계별 전달률과 전환 흐름 분석",
    purpose: "전환 흐름의 병목 구간과 단계별 이탈을 확인",
    image: "/portfolio-assets/goldcompany_funnel_dashboard.jpg",
    tags: ["Funnel", "Conversion", "Looker Studio"],
  },
  {
    project: "가제트코리아",
    title: "전사 매출 대시보드",
    description: "월별 매출, 판매 개수, 채널별 매출, 파트너별 비중 분석",
    purpose: "상품군, 국가, 파트너별 매출 흐름을 통합적으로 판단",
    image: "/portfolio-assets/gadget_revenue_dashboard.png",
    tags: ["Revenue", "Metabase", "BI"],
  },
  {
    project: "가제트코리아",
    title: "쿠폰 사용 데이터 대시보드",
    description: "쿠폰 사용 금액, 결제 금액, 쿠폰별 사용 비중 분석",
    purpose: "할인 정책과 실제 결제 금액의 관계를 분리해 수익성 관점에서 해석",
    image: "/portfolio-assets/gadget_coupon_dashboard.png",
    tags: ["Coupon", "Revenue", "Dashboard"],
  },
  {
    project: "가제트코리아",
    title: "경쟁사 리뷰 크롤링",
    description: "Trustpilot 리뷰를 수집·정제해 경쟁사 이슈와 USP를 도출",
    purpose: "가격, 연결 안정성, 고객 불만 요인을 서비스 기획에 반영",
    image: "/portfolio-assets/gadget_review_crawling.png",
    tags: ["Python", "Crawling", "Review Analysis"],
  },
  {
    project: "가제트코리아",
    title: "여행협회 회원사 리스트 크롤링",
    description: "회원사 정보를 수집해 제휴 후보 리스트를 구축",
    purpose: "잠재 제휴처 탐색과 B2B 영업 후보군 정리",
    image: "/portfolio-assets/gadget_travel_association_crawling.png",
    tags: ["Python", "Crawling", "Partnership"],
  },
  {
    project: "가제트코리아",
    title: "Mid Funnel 전환율 분석",
    description: "출발 국가·도착 국가별 중간 퍼널 전환율 분석",
    purpose: "국가 조합별 전환 병목과 집중 운영 구간 판단",
    image: "/portfolio-assets/global_mid_funnel_conversion_analysis.png",
    tags: ["Funnel", "Statistics", "Global"],
  },
  {
    project: "가제트코리아",
    title: "요일별 Engagement 통계 분석",
    description: "국가별 요일 효과와 참여율 차이를 통계적으로 검토",
    purpose: "요일별 운영 타이밍과 국가별 마케팅 집중 구간 판단",
    image: "/portfolio-assets/global_weekday_engagement_analysis.png",
    tags: ["Statistics", "Engagement", "ANOVA"],
  },
  {
    project: "와이케이지",
    title: "Naver GFA 광고 결과 보고서",
    description: "광고 예산, 소재, 매체, 운영 목적과 성과를 정리한 리포트",
    purpose: "소재별 성과와 채널 운영 방향을 정리해 다음 액션 제안",
    image: "/portfolio-assets/ykg_naver_gfa_report.png",
    tags: ["Naver GFA", "Report", "Creative Test"],
  },
];

const artifacts = [
  { title: "KPI 정의서", description: "공통 성과 판단 기준", icon: Target },
  { title: "13단계 퍼널맵", description: "유입-전환 흐름 구조화", icon: Workflow },
  { title: "Event Taxonomy", description: "GA4/GTM 이벤트 체계", icon: Network },
  { title: "분석용 데이터셋", description: "DB·GA4·매출 데이터 결합", icon: Database },
  { title: "통합 대시보드", description: "Looker Studio / Metabase", icon: PieChart },
  { title: "행동 분석 리포트", description: "Clarity 기반 UX 개선", icon: Search },
  { title: "자동화 스크립트", description: "Python / Sheets / Slack", icon: Bot },
];

const dashboards = [
  {
    title: "Growth KPI Dashboard",
    purpose: "서비스 핵심 행동과 전환 흐름을 한 기준으로 모니터링",
    decision: "어떤 퍼널 단계가 우선 개선 대상인지 판단",
    data: "DB, GA4, GTM 이벤트",
    kpi: "회원가입, MY 등록, 튜토리얼 전환, 거래 신청",
    image: "/portfolio-assets/goldcompany_overview_dashboard.jpg",
  },
  {
    title: "Revenue & Coupon Dashboard",
    purpose: "매출, 쿠폰, 제휴 데이터를 수익성 관점으로 분리",
    decision: "할인 정책과 채널 운영의 우선순위 판단",
    data: "주문, 쿠폰, 채널, 파트너 데이터",
    kpi: "결제 금액, 쿠폰 사용액, 채널별 매출",
    image: "/portfolio-assets/gadget_coupon_dashboard.png",
  },
  {
    title: "Campaign Performance Report",
    purpose: "광고 소재와 매체별 성과 비교",
    decision: "다음 소재와 예산 운영 방향 결정",
    data: "Naver GFA 광고 성과, 주문 데이터",
    kpi: "CTR, 소재별 성과, 캠페인 목적",
    image: "/portfolio-assets/ykg_naver_gfa_report.png",
  },
  {
    title: "User Behavior Analysis Report",
    purpose: "사용자 탐색과 이탈 구간 확인",
    decision: "상세페이지 구조와 콘텐츠 우선순위 개선",
    data: "Clarity, 페이지 행동, 주문 데이터",
    kpi: "탐색 깊이, 이탈 구간, 전환 행동",
    image: "/portfolio-assets/global_weekday_engagement_analysis.png",
  },
];

const skillGroups = [
  { group: "Data Analysis", list: ["SQL", "MySQL", "Python", "Pandas"] },
  { group: "Data Collection", list: ["GA4", "Google Analytics", "GTM", "Selenium"] },
  { group: "BI & Visualization", list: ["Looker Studio", "Data Studio", "Metabase", "Tableau"] },
  { group: "Growth & Funnel", list: ["KPI 관리", "AARRR Funnel", "A/B Test", "Clarity"] },
  { group: "Automation & Ops", list: ["Spreadsheet", "Sheets API", "Slack", "cron"] },
];

const career = [
  ["2026.01 - 2026.04", "골드앤컴퍼니", "Data / Growth"],
  ["2024.05 - 2025.01", "가제트코리아", "Data Analysis / BI"],
  ["2022.04 - 2023.03", "와이케이지", "Marketing / Data Analysis"],
  ["2021.10 - 2022.04", "비이케이스튜디오", "Marketing Strategy / Data Analysis"],
  ["2019.05 - 2020.10", "코드퍼블릭", "Data-based Marketing Ops"],
];

export default function DataAnalystPortfolio() {
  const [selectedProject, setSelectedProject] = useState("전체");

  const filteredEvidence = useMemo(() => {
    if (selectedProject === "전체") return evidenceItems;
    return evidenceItems.filter((item) => item.project === selectedProject);
  }, [selectedProject]);

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <a href="#home" className="text-sm font-bold tracking-tight text-slate-950">
            Data Analyst Portfolio
          </a>
          <nav className="flex gap-2 overflow-x-auto pb-1 text-xs font-semibold text-slate-600 lg:flex-wrap lg:justify-end lg:overflow-visible lg:pb-0">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-full px-3 py-2 transition hover:bg-orange-50 hover:text-[#B45309]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section id="home" className="scroll-mt-28">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm md:p-10">
            <p className="text-sm font-bold text-[#B45309]">
              Data Analyst · Growth Analytics · Decision Support
            </p>
            <h1 className="mt-5 break-keep text-4xl font-extrabold leading-tight tracking-tight text-slate-950 md:text-5xl">
              마케팅 경험을 바탕으로 데이터 가공·분석·의사결정 지원까지 연결하는 데이터 분석가
            </h1>
            <p className="mt-6 max-w-3xl break-keep text-base leading-8 text-slate-600 md:text-lg">
              성과를 만드는 실행 경험과 데이터 분석 역량을 연결해, 비즈니스가 같은 기준으로 판단하고 더 빠르게 실행할 수 있는 데이터 구조를 만듭니다.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#case-studies">
                대표 프로젝트 보기
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href={RESUME_URL} variant="secondary" target="_blank" rel="noreferrer">
                <ExternalLink className="h-4 w-4" />
                이력서 바로가기
              </ButtonLink>
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {heroStats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <Icon className="h-5 w-5 text-[#B45309]" />
                    <p className="mt-3 text-xs font-bold text-slate-500">{stat.label}</p>
                    <p className="mt-1 break-keep text-lg font-extrabold text-slate-950">{stat.value}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-[28px] border border-orange-100 bg-[#FFF7ED] p-4 shadow-sm md:p-6">
            <a href="/portfolio-assets/goldcompany_overview_dashboard.jpg" target="_blank" rel="noreferrer">
              <img
                src="/portfolio-assets/goldcompany_overview_dashboard.jpg"
                alt="골드앤컴퍼니 Daily Dashboard 미리보기"
                className="aspect-video w-full rounded-2xl border border-white object-cover object-top shadow-sm"
              />
            </a>
            <div className="mt-5 grid gap-3">
              {[
                ["Data Structure", "흩어진 데이터를 분석 가능한 수집 구조로 재정렬"],
                ["KPI & Funnel", "조직이 같은 기준으로 보는 지표와 퍼널 설계"],
                ["Decision Support", "분석 결과를 UX, 광고, 리포팅 자동화로 연결"],
              ].map(([title, description]) => (
                <div key={title} className="rounded-2xl border border-orange-100 bg-white p-4">
                  <p className="text-sm font-bold text-[#B45309]">{title}</p>
                  <p className="mt-1 break-keep text-sm leading-6 text-slate-600">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Section
        id="about"
        eyebrow="About"
        title="실행 경험과 분석 역량을 연결하는 데이터 분석가"
        description="데이터를 사후 보고에 머무르게 하지 않고, 문제 정의·우선순위·실행 방향을 결정하는 기준으로 만듭니다."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <InfoCard
            title="제가 해결해온 문제"
            items={[
              "UTM 유실과 전환 데이터 단절로 흐름을 설명하기 어려운 상황",
              "총매출 중심 집계로 쿠폰, 제휴, 채널 성과 판단이 어려운 상황",
              "사용자 이탈 구간과 탐색 병목을 행동 데이터로 확인해야 하는 상황",
              "반복적인 주문·매출 리포팅을 자동화 가능한 구조로 바꿔야 하는 상황",
            ]}
          />
          <InfoCard
            title="핵심 역량"
            items={[
              "Python, SQL, Pandas 기반 데이터 수집·정제·가공",
              "GA4, GTM, dataLayer 기반 이벤트 설계와 전환 추적",
              "KPI 정의, AARRR Funnel 설계, 분석용 데이터셋 구축",
              "Looker Studio, Metabase, Tableau 기반 시각화와 리포팅",
              "마케팅, 개발, 기획 조직과 협업하는 프로젝트형 분석 경험",
            ]}
          />
        </div>
      </Section>

      <Section
        id="framework"
        eyebrow="Framework"
        title="My Data Decision Framework"
        description="데이터 수집 구조부터 실행 지원까지, 분석이 실제 개선으로 이어지도록 설계하는 과정입니다."
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {frameworkSteps.map((step) => {
            const Icon = step.icon;
            return (
              <Card key={step.title}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#B45309]">{step.step}</span>
                  <Icon className="h-6 w-6 text-[#B45309]" />
                </div>
                <h3 className="mt-5 text-lg font-extrabold text-slate-950">{step.title}</h3>
                <p className="mt-3 break-keep text-sm leading-7 text-slate-600">{step.description}</p>
              </Card>
            );
          })}
        </div>
      </Section>

      <Section
        id="case-studies"
        eyebrow="Case Studies"
        title="대표 프로젝트"
        description="문제 정의에서 데이터 구조화, 분석, 실행 개선으로 이어진 흐름을 중심으로 정리했습니다."
      >
        <div className="grid gap-5 lg:grid-cols-3">
          {caseStudies.map((item, index) => (
            <Card key={item.company}>
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-extrabold text-[#B45309]">Case {String(index + 1).padStart(2, "0")}</p>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                  {item.company}
                </span>
              </div>
              <h3 className="mt-4 break-keep text-xl font-extrabold leading-snug text-slate-950">{item.title}</h3>
              <ProjectLine label="Problem" value={item.problem} />
              <ProjectLine label="My Role" value={item.role} />
              <div className="mt-4 rounded-2xl border border-orange-200 bg-orange-50 p-4 text-sm font-bold leading-6 text-[#9A3412]">
                {item.outcome}
              </div>
              <TagList tags={item.tags} />
              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#B45309] hover:text-[#9A3412]"
              >
                프로젝트 상세 링크 placeholder
                <ExternalLink className="h-4 w-4" />
              </a>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        id="evidence-gallery"
        eyebrow="Evidence Gallery"
        title="실제 분석 산출물"
        description="코드, 크롤링 결과, 통계 분석, 대시보드, 광고 리포트 등 실제 업무에서 만든 산출물을 프로젝트별로 정리했습니다."
      >
        <div className="mb-7 flex flex-wrap gap-2">
          {["전체", "골드앤컴퍼니", "가제트코리아", "와이케이지"].map((project) => (
            <button
              key={project}
              type="button"
              onClick={() => setSelectedProject(project)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                selectedProject === project
                  ? "bg-[#B45309] text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-orange-200 hover:bg-orange-50 hover:text-[#B45309]"
              }`}
            >
              {project}
            </button>
          ))}
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredEvidence.map((item) => (
            <article key={`${item.project}-${item.title}`} className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm">
              <a href={item.image} target="_blank" rel="noreferrer" className="block bg-slate-100">
                <img
                  src={item.image}
                  alt={`${item.project} ${item.title}`}
                  className="aspect-video w-full object-cover object-top transition duration-200 hover:scale-[1.02]"
                />
              </a>
              <div className="p-5">
                <p className="text-xs font-extrabold text-[#B45309]">{item.project}</p>
                <h3 className="mt-2 break-keep text-lg font-extrabold text-slate-950">{item.title}</h3>
                <p className="mt-3 break-keep text-sm leading-6 text-slate-600">{item.description}</p>
                <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-xs leading-5 text-slate-600">
                  <span className="font-extrabold text-slate-800">활용 목적: </span>
                  {item.purpose}
                </div>
                <TagList tags={item.tags} />
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="artifacts"
        eyebrow="Artifacts"
        title="분석 과정에서 만든 산출물"
        description="문제 정의부터 데이터 수집, KPI 설계, 대시보드, 자동화까지 실제 업무 산출물을 보여주는 영역입니다."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {artifacts.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="text-center">
                <Icon className="mx-auto h-7 w-7 text-[#B45309]" />
                <p className="mt-4 break-keep text-sm font-extrabold text-slate-900">{item.title}</p>
                <p className="mt-2 break-keep text-xs leading-5 text-slate-500">{item.description}</p>
              </Card>
            );
          })}
        </div>
      </Section>

      <Section
        id="dashboards-reports"
        eyebrow="Dashboards & Reports"
        title="의사결정을 위한 대시보드와 리포트"
        description="대시보드는 화면이 아니라, 조직이 같은 기준으로 판단하게 만드는 운영 체계입니다."
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {dashboards.map((item) => (
            <article key={item.title} className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm">
              <a href={item.image} target="_blank" rel="noreferrer" className="block bg-slate-100">
                <img src={item.image} alt={item.title} className="aspect-video w-full object-cover object-top" />
              </a>
              <div className="space-y-3 p-5 text-sm leading-6 text-slate-600">
                <h3 className="break-keep text-base font-extrabold text-slate-950">{item.title}</h3>
                <MetaLine label="목적" value={item.purpose} />
                <MetaLine label="지원한 판단" value={item.decision} />
                <MetaLine label="사용 데이터" value={item.data} />
                <MetaLine label="주요 KPI" value={item.kpi} />
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="skills"
        eyebrow="Skills"
        title="목적별 기술 스택"
        description="도구 나열보다 어떤 문제를 해결하기 위해 사용했는지에 초점을 맞췄습니다."
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {skillGroups.map((group) => (
            <Card key={group.group}>
              <h3 className="text-sm font-extrabold text-[#B45309]">{group.group}</h3>
              <div className="mt-4 space-y-2">
                {group.list.map((skill) => (
                  <p key={skill} className="rounded-xl bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700">
                    {skill}
                  </p>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        id="resume"
        eyebrow="Resume"
        title="경력 요약"
        description="경력기술서의 핵심 표현을 웹사이트 문장에 맞게 짧고 명확하게 정리했습니다."
      >
        <Card>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.2fr_0.9fr]">
            <div>
              <h3 className="text-lg font-extrabold text-slate-950">Career Summary</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                {[
                  "총 4년 2개월 경력",
                  "마케팅 실행과 데이터 분석을 연결한 실무 경험",
                  "KPI, 퍼널, 분석용 데이터셋, 대시보드 구축 경험",
                  "사용자 행동, 매출, 쿠폰, 제휴, 광고 데이터 분석 경험",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" />
                    <span className="break-keep">{item}</span>
                  </li>
                ))}
              </ul>
              <ButtonLink href={RESUME_URL} className="mt-6" target="_blank" rel="noreferrer">
                <ExternalLink className="h-4 w-4" />
                이력서 바로가기
              </ButtonLink>
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-950">Experience</h3>
              <div className="mt-4 space-y-3">
                {career.map(([period, company, role]) => (
                  <div key={`${period}-${company}`} className="grid gap-1 rounded-2xl bg-slate-50 p-4 text-sm sm:grid-cols-[8rem_1fr]">
                    <p className="font-bold text-[#B45309]">{period}</p>
                    <p className="break-keep text-slate-700">
                      <span className="font-extrabold text-slate-950">{company}</span> · {role}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-950">Education</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                <li className="break-keep">고려사이버대학교 융합정보대학원 데이터사이언스 전공 석사</li>
                <li className="break-keep">한양사이버대학교 마케팅학과 졸업</li>
              </ul>
              <h3 className="mt-7 text-lg font-extrabold text-slate-950">Certification</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                <li className="break-keep">ADsP 데이터분석 준전문가 | 2025.11</li>
              </ul>
            </div>
          </div>
        </Card>
      </Section>

      <section id="contact" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-14 pb-24">
        <div className="rounded-[28px] bg-slate-950 p-7 text-white shadow-sm md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-center">
            <div>
              <p className="text-sm font-bold text-orange-200">Contact</p>
              <h2 className="mt-3 break-keep text-3xl font-extrabold leading-tight md:text-4xl">
                데이터가 실제 성과로 이어지게 만드는 일을 합니다.
              </h2>
            </div>
            <div className="grid gap-3">
              <ContactLink icon={Mail} label="jeon_nonslip@naver.com" href="mailto:jeon_nonslip@naver.com" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function Section({
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-7xl scroll-mt-28 px-5 py-14">
      <div className="max-w-3xl">
        <p className="text-sm font-extrabold text-[#B45309]">{eyebrow}</p>
        <h2 className="mt-2 break-keep text-3xl font-extrabold tracking-tight text-slate-950 md:text-4xl">
          {title}
        </h2>
        <p className="mt-4 break-keep text-base leading-7 text-slate-600">{description}</p>
      </div>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  download,
  target,
  rel,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  download?: boolean;
  target?: string;
  rel?: string;
}) {
  const base =
    "inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold transition";
  const styles =
    variant === "primary"
      ? "bg-[#B45309] text-white hover:bg-[#9A3412]"
      : "border border-slate-300 bg-white text-slate-800 hover:border-orange-200 hover:bg-orange-50 hover:text-[#B45309]";

  return (
    <a
      href={href}
      download={download}
      target={target}
      rel={rel}
      className={`${base} ${styles} ${className}`}
    >
      {children}
    </a>
  );
}

function InfoCard({ title, items }: { title: string; items: string[] }) {
  return (
    <Card>
      <h3 className="break-keep text-xl font-extrabold text-slate-950">{title}</h3>
      <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" />
            <span className="break-keep">{item}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function ProjectLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="mt-4">
      <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#B45309]">{label}</p>
      <p className="mt-2 break-keep text-sm leading-6 text-slate-600">{value}</p>
    </div>
  );
}

function TagList({ tags }: { tags: string[] }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-bold text-[#9A3412]"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

function MetaLine({ label, value }: { label: string; value: string }) {
  return (
    <p className="break-keep">
      <span className="font-extrabold text-slate-900">{label}: </span>
      {value}
    </p>
  );
}

function ContactLink({
  icon: Icon,
  label,
  href,
}: {
  icon: typeof Mail;
  label: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-bold text-white transition hover:bg-white/10"
    >
      <Icon className="h-4 w-4 text-orange-200" />
      {label}
    </a>
  );
}

void ACCENT;
void ACCENT_HOVER;
