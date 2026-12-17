# 기어랩4050 (GearLab 4050) — 정적 사이트

**4050 가전·골프·생활템 스펙 & 유지비 비교 랩** — `side-hustle/kr-blogs-plan.md` 트랙 B 초기 사이트.
순수 HTML/CSS/JS, 빌드 도구·프레임워크 없음. 광고·제휴 링크 없이 공식 스펙·공개 가격 기반 비교 정보만 싣습니다.

> **도메인 주의**: 아직 개인 도메인이 없어 canonical·OG·JSON-LD·sitemap·RSS의 기준 주소는
> 현재 라이브 주소 `https://gear-1ab4050.kch1455.workers.dev`로 통일되어 있습니다(2026-12-17).
> 도메인을 등록하면 `side-hustle/kr-gear-build/build.py`의 `BASE`와 `validate.py`의 `BASE`를 바꾸고 재빌드하세요.
>
> ```bash
> cd side-hustle/kr-gear-build && python3 build.py && python3 validate.py
> ```
> 문의 이메일 `hello@gearlab4050.com`도 새 도메인에 맞춰 바꾸거나 Cloudflare Email Routing으로 전달하세요.

## 폴더 구조

```
kr-gear-site/
├── index.html                  홈 (히어로, 핵심 숫자 6개, 대표 비교, 새 가이드 6편, 주제 4갈래, 비교 원칙, 예정 가이드)
├── guides.html                 가이드 전체 (게시 7편 + 예정 주제)
├── about.html                  소개·편집 정책·독립성
├── contact.html                이메일 문의, 정정 요청 템플릿(복사 버튼)
├── privacy.html                개인정보처리방침 (현재 광고·제휴 없음, 도입 시 고지)
├── disclaimer.html             면책 고지·편집 정책 (직접 사용 후기 아님, 의료기기·골프 규정 주의, AI 보조 작성)
├── 404.html                    찾을 수 없는 페이지 (루트 절대경로)
├── articles/
│   ├── neck-shoulder-massager-buying-guide/index.html      목어깨 마사지기·마사지건 스펙 4가지
│   ├── robot-vacuum-maintenance-cost-3years/index.html     올인원 로봇청소기 3년 유지비 계산
│   ├── air-purifier-filter-replacement-guide/index.html    공기청정기 필터 교체 주기·정품 vs 호환
│   ├── golf-rangefinder-buying-guide-4050/index.html       4050 골프 거리측정기 레이저 vs GPS 워치
│   ├── golf-bag-delivery-cost-guide-2026/index.html        골프백 택배 요금·포장·골프장 발송 주의사항
│   ├── cordless-vacuum-vs-wet-mop-cost-weight/index.html   무선청소기 vs 물걸레청소기 무게·배터리·3년 유지비
│   └── golf-launch-monitor-sc4-pro-vs-garmin-r10/index.html 스윙분석기 SC4 PRO vs 가민 R10 공간·지표·구독료
├── styles.css                  전체 스타일 (모바일 우선, 인쇄·동작 최소화 대응)
├── script.js                   모바일 메뉴, 목차 하이라이트, 체크리스트 저장, 복사, 계산기 2종
├── assets/
│   ├── favicon.svg
│   ├── og-default.png          OG 이미지 1200×630 (기본)
│   └── og-compare.png          OG 이미지 1200×630 (대표 글)
├── sitemap.xml                 전체 13 URL
├── rss.xml                     전체 본문 RSS (네이버 서치어드바이저 RSS 제출용, 7편)
├── robots.txt
├── _headers                    보안 헤더 (Cloudflare Pages/Workers용, 다른 호스팅은 무시)
├── .nojekyll                   GitHub Pages Jekyll 비활성화
└── README.md
```

생성 스크립트와 원고 조각은 사이트 밖 `side-hustle/kr-gear-build/`에 있습니다
(`content/article_*.html`, `content/page_*.html`, `build.py`, `validate.py`, `make_assets.py`).

## 콘텐츠 원칙 (QA)

- **확인일**: 모든 글 상단 `확인일: 2026년 12월 16일`, 작성일·수정일 동일.
- **출처**: 글마다 공식 출처 6~13개 + 공식 URL·확인 시점 명시.
- **데이터**: 모든 글이 표 3~6개, 계산식·계산기, 상황별 가이드, 비추천 조건, 체크리스트, FAQ 7~8문항 포함.
- **직접 사용 후기 아님**: 글 첫 부분과 각주·면책에 표시. “직접 써봤다” 표현 없음.
- **의료·효능 표현 금지**: 마사지기 글은 식약처 품목 고시·의료기기법 제26조 제7항 기준만 설명하고 효능을 표방하지 않음.
- **광고·제휴 없음**: 쿠팡파트너스·애드센스 코드 없음. 도입 시 글 첫 부분 대가성 표시, privacy·disclaimer 갱신 필요.
- **AI 보조 작성 공개**: 소개·면책·푸터에 명시.

## 배포

### Option A — Cloudflare Pages (권장, `koreafixes`와 동일 방식)

1. GitHub 저장소(예: `gearlab4050`)를 만들고 이 폴더 내용을 저장소 루트에 올립니다.
2. Cloudflare 대시보드 → **Workers & Pages → Create → Pages → Connect to Git** → 저장소 선택.
3. 빌드 설정: Framework preset **None**, build command **(비움)**, build output directory **`/`**.
4. 배포 후 Custom domain에 도메인을 연결합니다. `_headers`가 자동 적용됩니다.

### Option B — GitHub Pages

1. 저장소 루트에 이 폴더 내용을 push (branch `main`).
2. **Settings → Pages → Source: Deploy from a branch → main / (root)** → Save.
3. Custom domain을 설정하고 DNS 레코드를 추가하거나 `CNAME` 파일을 만듭니다. (`.nojekyll` 포함, `_headers`는 무시됨.)

두 호스팅 모두 `articles/<slug>/index.html`을 `/articles/<slug>/`로, 루트 페이지를 `/*.html`로 서빙합니다. 내부 링크·canonical은 그 경로를 사용합니다.

## 게시 전 확인

- **도메인 치환**: `gear-1ab4050.kch1455.workers.dev` → 실제 도메인 (kr-gear-build의 `BASE` 두 곳 수정 후 재빌드; sitemap·rss·canonical·JSON-LD·OG 포함).
- **이메일**: `hello@gearlab4050.com` → 실제 수신 메일(또는 Cloudflare Email Routing).
- **검색 등록**: Google Search Console(소유확인 메타태그 추가), 네이버 서치어드바이저(사이트맵 + **RSS 제출** — 네이버 블로그 탭 수집용), 다음 검색 등록.
- **광고·제휴**: 아직 없음. 도입 시 (1) 글 첫 부분 대가성 표시 (2) `privacy.html` 광고 쿠키 고지 (3) `disclaimer.html` 갱신.
- **이미지**: 현재 외부 이미지 핫링크 없음. 제품 이미지를 넣을 경우 권리 확인 후 `alt`와 출처 표기.

## 새 글 추가하기

1. `side-hustle/kr-gear-build/content/article_XX.html`에 본문 조각을 만듭니다(첫 문단은 `update-note`).
   - 제목는 `h2 id="..."`, FAQ는 `<div class="faq-item"><h3>질문</h3><p>답</p></div>` 형식이면 목차·FAQ 스키마가 자동 생성됩니다.
2. `build.py`의 `ARTICLES`에 메타(제목·설명·카테고리·읽기 시간·키워드 등)를 추가하고 `python3 build.py` 실행.
3. `python3 validate.py`로 태그 균형·내부 링크·JSON-LD·사이트맵·RSS를 검증합니다.
4. 사이트 폴더만 GitHub에 push (또는 Cloudflare에 배포)합니다.

## 검증 도구

`side-hustle/kr-gear-build/validate.py`가 확인하는 항목:

- 필수 파일 존재, 모든 HTML 태그 균형(void 요소 처리), 중복 id, `h1` 1개
- title/description/canonical/language, 중복 title·canonical
- 내부 링크·앵커·자산(stylesheet/script/icon) 404 없음 (외부 `http(s)` 링크는 제외)
- JSON-LD 파싱, 글마다 `Article` + `BreadcrumbList` + `FAQPage`(HTML FAQ 개수와 스키마 개수 일치)
- `sitemap.xml` 13개 URL ↔ 실제 파일 매핑
- `rss.xml` 7개 item, 전체 본문 `content:encoded` 포함
- 글마다 한글 3,000자 이상, 표 2개 이상, 출처 6개 이상

최근 결과: `checked 14 HTML files, 463 internal links/assets — OK: all checks passed`
(한글 분량: 4,571~5,182자, 표 3~6개, 출처 8~13개, FAQ 7~8문항)

## 면책

기어랩4050은 제조사·유통사·택배사·골프 단체와 제휴하지 않은 독립 정보 사이트입니다.
모든 글은 공개 자료를 바탕으로 한 일반 정보이며 직접 사용 후기가 아닙니다. 가격·요금·규정은 확인일(2026-12-16) 기준이며 달라질 수 있습니다.
