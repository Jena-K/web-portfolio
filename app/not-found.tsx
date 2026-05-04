import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] px-5 py-20 text-slate-900">
      <div className="mx-auto max-w-xl rounded-[24px] border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-extrabold text-[#B45309]">Not Found</p>
        <h1 className="mt-3 text-3xl font-extrabold">페이지를 찾을 수 없습니다.</h1>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          포트폴리오 홈으로 돌아가 주요 섹션을 확인해 주세요.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-[#B45309] px-6 text-sm font-bold text-white transition hover:bg-[#9A3412]"
        >
          Home으로 돌아가기
        </Link>
      </div>
    </main>
  );
}
