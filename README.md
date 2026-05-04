# Data Analyst Portfolio

Next.js App Router 기반의 데이터 분석가 원페이지 포트폴리오입니다.

## Local Development

```bash
npm install
npm run dev
```

기본 개발 주소는 `http://127.0.0.1:3000` 또는 `http://localhost:3000`입니다.

## Cloudflare Pages Deployment

이 프로젝트는 정적 사이트로 export되도록 설정되어 있습니다.

- Framework preset: `Next.js`
- Build command: `npm run build:cloudflare`
- Output directory: `out`
- Root directory: repository root
- Node.js version: `22` 권장

`next.config.ts`의 `output: "export"` 설정 때문에 `next build` 실행 후 Cloudflare Pages가 배포할 정적 파일이 `out/` 폴더에 생성됩니다.

## Assets

포트폴리오 산출물 이미지는 아래 경로에서 불러옵니다.

```text
public/portfolio-assets/
```

컴포넌트에서는 `/portfolio-assets/파일명` 형식으로 참조합니다.

현재 이미지는 민감정보가 블러 처리된 버전을 사용하지만, 실제 공개 전에는 반드시 이미지를 크게 열어 최종 육안 검수해야 합니다.

## Checks

```bash
npm run check
npm run build:cloudflare
```
