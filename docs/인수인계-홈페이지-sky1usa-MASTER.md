# SKY ONE SOLUTION — sky1usa.com 홈페이지 최종 인수인계 문서 (MASTER)

| 항목 | 내용 |
|------|------|
| **문서 목적** | Cloud Agent / 후속 개발자가 대화·커밋·인프라 맥락 없이 이어서 작업할 수 있도록 **시간순·주제별** 전체 이력 정리 |
| **범위** | GitHub 저장소 `SKY-ONE-SOL/blog-starter-kit` — **마케팅 홈페이지만** |
| **비범위 (절대 수정 금지)** | **`wms.sky1usa.com` WMS 애플리케이션** 본체. 본 저장소는 WMS에 **외부 링크만** 제공함 (`src/lib/brand.ts`의 `WMS_URL`) |
| **문서 작성 기준** | 저장소 `main`/현재 작업 브랜치 @ `bdd4b1d` 확인 후, 2026-12-29 11:18 CST 사용자 요청에 따라 문서·ZIP만 최신화 |
| **다운로드 (ZIP)** | **`docs/sky1usa-homepage-handover.zip`** — MASTER + 배포 가이드 + 로드맵 + README 복사본 4종 묶음 |
| **다운로드 (단일 MD)** | `docs/인수인계-홈페이지-sky1usa-MASTER.md` |
| **GitHub ZIP** | `main` 병합 후: https://github.com/SKY-ONE-SOL/blog-starter-kit/raw/main/docs/sky1usa-homepage-handover.zip  / 현재 작업 브랜치 확인용: `https://github.com/SKY-ONE-SOL/blog-starter-kit/raw/cursor/homepage-build-d502/docs/sky1usa-homepage-handover.zip` |

---

## 0. 2026-12-29 최종 인수인계 상태

| 항목 | 현재 값 / 인계 메모 |
|------|--------------------|
| 요청 시각 | 2026-12-29 11:18 CST (사용자 로컬: America/Chicago) |
| 처리 범위 | **기록 관리만** 수행. WMS 코드·DB·배포·DNS는 수정하지 않음 |
| 현재 로컬 브랜치 | `cursor/homepage-build-d502` |
| 기준 원격/프로덕션 브랜치 | `main` (`origin/main`) |
| 확인된 기준 SHA | `bdd4b1dc36e10f9919b98b6867ea5f68901b7c20` — 문서 ZIP 패키지 추가 커밋 |
| 브랜치 관계 | 확인 시점에 `cursor/homepage-build-d502`와 `main` 모두 `bdd4b1d`를 포함. 새 작업은 문서/ZIP만 변경 |
| 다운로드 산출물 | `docs/sky1usa-homepage-handover.zip` |
| 단일 MD 산출물 | `docs/인수인계-홈페이지-sky1usa-MASTER.md` |
| ZIP 생성 명령 | `npm run docs:handover-zip` |
| 빌드 확인 | 기존 문서 생성 직전까지 문서/ZIP 변경만 있었고 앱 소스 미수정. 문서 변경 후에도 앱 런타임 영향 없음 |
| WMS 영향 | 없음. 본 저장소는 `https://wms.sky1usa.com/login` 외부 링크만 보유 |

### 0.1 이번 요청에서 확인한 사실

- 저장소는 `SKY-ONE-SOL/blog-starter-kit`이며, 현재 내용은 단순 블로그 스타터가 아니라 **SKY ONE SOLUTION 기업 홈페이지**이다.
- 이미 다음 문서가 존재했다: `docs/인수인계-홈페이지-sky1usa-MASTER.md`, `docs/업데이트-배포-가이드.md`, `docs/플랫폼-전략-로드맵.md`.
- 이미 다운로드 ZIP도 존재했다: `docs/sky1usa-homepage-handover.zip`. ZIP 내부 파일은 `README-repo.md`, `업데이트-배포-가이드.md`, `인수인계-홈페이지-sky1usa-MASTER.md`, `플랫폼-전략-로드맵.md` 4종이었다.
- 기존 MASTER 문서 기준 커밋이 `ed6834b`로 오래되어 있었으므로, 최신 문서/ZIP 커밋(`839fd7c`, `bdd4b1d`)과 이번 사용자 요청 기록을 보강해야 했다.
- 사용자가 명시적으로 “WMS 시스템에는 영향 없도록 기록 관리만” 요청했으므로, 작업 범위는 **docs/README/scripts 문서 패키징**에 한정한다.

### 0.2 다른 에이전트가 바로 이어받는 방법

1. 저장소 상태 확인: `git status --short --branch`
2. 최신 인계 문서 열기: `docs/인수인계-홈페이지-sky1usa-MASTER.md`
3. ZIP 산출물 확인: `unzip -l docs/sky1usa-homepage-handover.zip`
4. 문서 수정 시 ZIP 재생성: `npm run docs:handover-zip`
5. 홈페이지 코드 수정이 필요한 경우에만 `src/app/_components/site/`, `src/lib/i18n/translations.ts`, `src/lib/images.ts`, `src/lib/brand.ts`를 수정
6. WMS 관련 요청은 홈의 외부 링크(`WMS_URL`) 수정인지, 별도 WMS 시스템 작업인지 먼저 구분

## 1. 한 줄 요약

**Montgomery 기반 자동차 부품 물류·창고·조립·품질** 회사 소개용 **Next.js 15 단일 페이지(섹션 앵커) 홈페이지**가 Vercel + `sky1usa.com` / `www.sky1usa.com`으로 운영되며, 한·영 전환, Network OEM 지도·표, Innovation/About/Client Login(WMS 로그인 URL 링크) 등이 `main`에 반영된 상태이다.

---

## 2. 프로덕션·URL·인프라

### 2.1 URL

| URL | 역할 | 저장소/호스팅 |
|-----|------|----------------|
| `https://sky1usa.com` | 프로덕션 홈 (apex) | `blog-starter-kit` → Vercel 프로젝트 **blog-starter-kit** |
| `https://www.sky1usa.com` | apex에서 **308 리다이렉트** 대상(Primary www 구성 시) | 동일 |
| `https://wms.sky1usa.com/login` | **별도 WMS** 로그인 화면 | **본 저장소 아님** — 홈은 링크만 |

### 2.2 Git

- **원격:** `https://github.com/SKY-ONE-SOL/blog-starter-kit`
- **배포 브랜치:** `main`
- **최신 커밋 (문서 기준):** `bdd4b1d` — *Add downloadable handover documentation ZIP package* (이후 본 요청에서 문서/ZIP만 추가 갱신)

### 2.3 Vercel (대화·스크린샷 기준, 2026-07-21 전후)

- 프로젝트: **blog-starter-kit** (`sky-one-sol-s-projects`)
- 도메인:
  - `sky1usa.com` — Valid
  - `www.sky1usa.com` — 추가 후 Invalid → Cloudflare DNS 반영 후 **Valid**
  - 설정 예: apex → `www` **308 Permanent Redirect** (스크린샷 기준)
- 배포: PR이 `main`에 머지되면 자동 빌드(연결된 경우). 미반영 시 Vercel Deployments에서 `main` 재배포.

### 2.4 DNS (Cloudflare — 대화 기준)

| 호스트 | 타입 | 대상 (예시) | 프록시 |
|--------|------|-------------|--------|
| `sky1usa.com` (또는 `@`) | CNAME | `15d4ae89fce33585.vercel-dns-017.com` 등 Vercel 안내값 | **DNS 전용 (회색)** 권장 |
| `www` | CNAME | 동일 Vercel 타깃 | **DNS 전용** (Vercel이 Proxy Disabled 요구) |
| `wms` | CNAME | 별도 Vercel/WMS 프로젝트 | WMS 팀 관리 |

**증상 이력:** 초기에는 `www` DNS 레코드 없음 → NXDOMAIN. Cloudflare에 `www` CNAME 추가 후 전파·Vercel Valid.

### 2.5 기술 스택

- **Next.js 15** (App Router), **React 19**, **Tailwind CSS**
- TypeScript, `npm` (Node — Agent SDK/Bun 아님)
- 블로그 템플릿 잔존: `_posts/`, `/posts/[slug]` (홈이 메인, 블로그는 부가)

---

## 3. 사업·콘텐츠 방향 (반드시 유지할 메시지)

대화에서 확정된 **사업 정의:**

- **완성차 조립·완성차 창고가 아님**
- **자동차 부품** 창고 보관, 부품 조립(서브어셈블리·키팅 등) 후 **OEM 완성차 조립 공장**에 공급
- QC/검사/리워크는 **부품** 단위·공장 투입 전 품질

문구는 주로 `src/lib/i18n/translations.ts`에 있음. 일부 문구에서 “완성차가 아닌…” 같은 **부정형 설명은 사용자 요청으로 삭제**됨(자연스럽게 서술).

---

## 4. 현재 홈페이지 구조 (스냅샷)

### 4.1 섹션 순서 (`src/app/_components/site/site-shell.tsx`)

```
Hero → News → Business Area → Network → Innovation → About → Contact → Marquee → Footer
```

**중요:** 상단 네비와 동일하게 **Innovation이 About보다 위**. (과거 About↔Innovation 역순 버그 수정 커밋 `4abb4e1`)

### 4.2 헤더 네비게이션 (`navItems` + `wmsNavItem`)

**데스크톱:**

- 왼쪽: `#business` · `#network` · `#innovation` · `#about` · `#contact` (문의 메뉴 라벨)
- 오른쪽: **`Client Login` / `고객 로그인`** → `https://wms.sky1usa.com/login` (새 탭) → **언어 토글** → **Contact Us / 문의하기** 버튼 (`#contact`)

**푸터 메뉴 (`footerNavItems`):** Business … About → **WMS 링크** → Contact

구현: `src/app/_components/site/site-header.tsx`, `site-footer.tsx`, `src/lib/i18n/translations.ts`

### 4.3 주요 섹션별 데이터 소스

| 섹션 | 컴포넌트 | 데이터/에셋 |
|------|----------|-------------|
| Hero | `hero-section.tsx` | `translations hero`, `siteImages.hero` |
| News | `news-section.tsx` | `translations news` × 4, `siteImages.news[]` |
| Business | `business-area-section.tsx` | `businessArea.cards`, 카드별 `siteImages.business.*` |
| Network | `network-section.tsx` | `networkSection`, `location` 테이블, `regional-oem-locations.png` |
| Innovation | `innovation-section.tsx` | `innovationSection`, 창고/조립 이미지 |
| About | `about-section.tsx` | `about`, `siteImages.facility` = `news-facility.jpg` |
| Contact | `contact-section.tsx` | `contact.subtitleLines[]` (2문단) |

### 4.4 About 섹션 (최종 UX, `ed6834b`)

**Location (3줄):**

- Montgomery, Alabama, USA  
- Opelika, Alabama, USA  
- Auburn, Alabama, USA  

**삭제됨:** Total Area, Warehouse 면적 필드

**Zone 카드 설명:**

| Zone | EN | KO |
|------|----|----|
| A | Montgomery | 몽고메리 |
| B | Opelika | 오펠라이카 |
| C | Auburn | 어번 |

### 4.5 Network 섹션 (최종)

- 상단 배너: `public/images/network.jpg`
- **Regional OEM Locations** 인포그래픽: `public/images/regional-oem-locations.png` (사용자 업로드 PNG, 커밋 `a7b4c83`)
- OEM 표: 컬럼 **OEM Plant · Location · Remark** only  
  - **Distance · Travel Time 삭제** (`df32174`)
- 표 제목 EN: *OEM Assembly Plants* (거리 강조 제목 폐기)

**미완료(이미지):** PNG 지도 **오른쪽 목록의 mile 거리 텍스트**는 이미지 내부 그래픽이라 코드로 제거 불가 → **새 PNG 교체** 필요.

### 4.6 Innovation 섹션 (문구 요약)

- EN title: *End-to-End Parts Logistics, Warehousing, Assembly & Quality* (부품 중심 재포지셔닝 `84579d2`)
- KO title: *End-to-End 통합 솔루션*
- KO subtitle: *물류 · 창고 · 조립 · 품질 — 자동차 부품을 보관·가공해 완성차 조립 공장에 공급하는 최적의 환경*

### 4.7 Client Login (WMS 링크만 — WMS 코드 변경 없음)

- `src/lib/brand.ts`: `WMS_URL = "https://wms.sky1usa.com/login"`
- 라벨: EN `Client Login`, KO `고객 로그인`
- **동작:** 홈에서 링크 클릭 → WMS **Sign In** 페이지. 자동 로그인/SSO **없음** (대화에서 확인).

---

## 5. 파일·디렉터리 맵 (후속 작업 필수)

```
blog-starter-kit/
├── docs/
│   ├── 업데이트-배포-가이드.md      # 운영·배포 절차
│   ├── 플랫폼-전략-로드맵.md        # 홈+포털+WMS 장기 계획 (홈 외)
│   └── 인수인계-홈페이지-sky1usa-MASTER.md  # 본 문서
├── public/
│   ├── logo.png
│   └── images/                    # 교체 시 images.ts 경로 확인
├── src/
│   ├── app/
│   │   ├── layout.tsx               # SEO metadata
│   │   ├── page.tsx                 # SiteShell
│   │   └── _components/site/        # 홈 UI 전부
│   └── lib/
│       ├── brand.ts                 # LOGO, WMS_URL (외부 링크만)
│       ├── images.ts                # 이미지 경로 단일 정의
│       ├── i18n/
│       │   ├── translations.ts      # EN/KO 모든 카피 + navItems
│       │   └── language-context.tsx
│       └── domain/inventory.ts      # 포털/WMS용 타입 스텁 (UI 미연결)
├── scripts/
│   ├── set-regional-oem-map.mjs     # npm run images:regional-oem-map
│   └── generate-news-facility-image.mjs
└── .env.example                     # 포털/WMS 향후 env 템플릿
```

**미사용(홈에 미노출) 레거시 섹션 컴포넌트:** `services-section`, `quality-section`, `warehouse-section`, `location-section`, `careers-section` 등 — `site-shell`에 import 없음. 번역 키는 `translations.ts`에 잔존.

---

## 6. 시간대별 타임라인 (상세)

> Git 커밋 날짜는 **UTC** 기준. 한국/미국 현지 작업 커밋은 author timezone이 +0900인 경우 있음.  
> 아래는 **대략적 단계** + **대표 커밋** + **대화에서의 사용자 요청**을 묶은 것.

### Phase A — 2026-05-21 ~ 05-22: 홈페이지 리뉴얼 1차 (Glovis 스타일·브랜딩)

| 시기 (UTC) | 내용 | 대표 커밋/PR |
|------------|------|----------------|
| 05-21 | 회사명 SKY ONE SOLUTION 대문자 통일 | `0e0a64d` |
| 05-21 | 이미지 정합성 (검사/리워크/뉴스 카드) | `51521ec`, PR #3/#4 |
| 05-21 | Hero **TOTAL**, wordmark **TOTAL SOLUTION** | `3b696ba`, `2380633` |
| 05-21 | News 4카드, QC 이미지, Assembly 반영 | `198fcb3`, `828c75e` |
| 05-21 | Business Area: QC+Rework 통합, Assembly 카드 | `634d89b` |
| 05-21 | network.jpg 글로벌 맵 사이트 전역 사용 | `c64aa8d` |
| 05-22 | **PR #5 머지** — 최종 홈 구조 `cursor/sky1usa-final-ec2e` | `94f6e6e` |
| 05-22 | Vercel 빌드 수정 `next.config.ts`, 배포 문서 | `02ab5ea`, `bca5aef` |
| 05-22 | 허브 헤드라인·About 카피·OEM 거리표 확장 | `56088b0`, `fac0004`, `43bb6d8` |
| 05-22 | Network: 통계 블록 → **Southeast corridor map** 시도 (후 제거/교체) | `4a97a2b` ~ `d8edb01` |

### Phase B — 2026-05-28 ~ 05-29: Network 지도·Innovation·About·i18n

| 시기 (UTC) | 사용자/작업 의도 | 커밋 |
|------------|------------------|------|
| 05-28 | 구 corridor SVG/생성 지도 **삭제** | `7688c37` |
| 05-28 | **Regional OEM Locations** PNG 지도 추가 | `1e50ead`, `a7b4c83` (upload) |
| 05-28 | Innovation → 물류·창고·어셈블리 중심 | `5a3513b` |
| 05-28 | Network 부제 **볼드** | `7c70f7f` |
| 05-28 | About 면적 EN Acres/sq.ft, KO 평 | `db2300e` |
| 05-28 | Contact 부제 2문단 | `da13e3d` |
| 05-28 | About 이미지 ≠ Innovation (facility→news-facility.jpg) | `ccb4934` |
| 05-28 | Innovation 제목 One-Stop → End-to-End | `ea817d8`, `62580c2`, merge `2d5f834` |
| 05-28 | KO Innovation 제목·부제 단축 | `8bd2531` |
| 05-28 | About 라벨 Company Profile → **About** | `896e607` |
| 05-28 | 섹션 순서 Innovation before About | `4abb4e1` |
| 05-28 | i18n 감사 (KO 라벨, hero 평 단위, learnMore) | `95fb335` |
| 05-28 | 플랫폼 로드맵 문서 | `641e3c3` |
| 05-28 | **부품 창고·조립·공장 공급** 카피 전면 수정 | `84579d2` |

### Phase C — 2026-06-03: 카피 미세 조정

| 요청 | 커밋 |
|------|------|
| KO hero “완성차가 아닌…” 문구 삭제 | `ddd70f2` |
| KO PARTS WAREHOUSE “(완성차 보관 사업 아님)” 삭제 | `3a9b967` |
| KO PARTS ASSEMBLY “완성차 조립이 아닌” 삭제 | `cc9ac4f` |
| KO Innovation 부제 “물류·창고·조립·품질 — 자동차 부품을…” | `829d3f5` |
| EN/KO marquee·Innovation subtitle 정리 | `baf2a23` |

### Phase D — 2026-06-09: Client Login (WMS URL만)

| 요청 | 커밋 |
|------|------|
| WMS 링크 `https://wms.sky1usa.com/` | `0c31f3b` |
| 헤더 위치: 문의 메뉴와 토글 **사이** | `f2c4b6a` |
| 라벨 WMS → **Client Login** / **고객 로그인** | `7e9ba5d`, `555d845` |
| 로그인 페이지 명시 `/login` | `4047d82` |

**WMS 영향:** 없음 (URL 상수 + `<a href>` 만 변경).

### Phase E — 2026-07-21 (대화): www 도메인

- **문제:** `www.sky1usa.com` DNS 미등록
- **조치:** Vercel에 `www` 추가, Cloudflare `www` CNAME + DNS only
- **결과:** Vercel Valid; apex→www 308 (스크린샷)
- **저장소 변경:** 없음 (인프라만)

### Phase F — 2026-08-15: Network 표·About 위치

| 요청 | 커밋 |
|------|------|
| OEM 표 Distance/Travel Time 컬럼 삭제 | `df32174` |
| About: Opelika/Auburn 추가, Zone A/B/C 지명, 면적 삭제 | `ed6834b` |

### Phase G — 2026-12-29 (대화, US Central)

| 시각 (CST) | 요청/조사/조치 | 영향 범위 |
|------------|----------------|-----------|
| 11:18 | 사용자 요청: “최종 인수인계”, 시간대별 정리, 다른 에이전트가 히스토리 파악 가능, MD 파일, ZIP 다운로드, WMS 영향 없음 | 문서/기록만 |
| 11:19 | `git status --short --branch`, `git remote -v`, `git log --oneline`, `git show --stat HEAD`로 현재 상태 확인 | 읽기 전용 |
| 11:19 | 현재 브랜치 `cursor/homepage-build-d502`, `HEAD`=`bdd4b1d`, `main`/`origin/main`도 동일 SHA 포함 확인 | 읽기 전용 |
| 11:20 | 기존 문서/ZIP 존재 확인: MASTER, 업데이트·배포 가이드, 플랫폼 로드맵, ZIP 패키징 스크립트 | 읽기 전용 |
| 11:21 | `git log --date=iso-strict --max-count=80 main`으로 커밋 타임라인 재확인 | 읽기 전용 |
| 11:22 | `unzip -l docs/sky1usa-homepage-handover.zip`으로 ZIP 내부 파일 4종 확인 | 읽기 전용 |
| 11:23+ | 본 MASTER 문서 최신화 및 ZIP 재생성. **WMS 코드/DB/배포/DNS 미수정** | 문서/ZIP만 |

---

## 7. 사용자 요청 ↔ 구현 매트릭스 (대화 전체)

| # | 요청 요지 | 결과 |
|---|-----------|------|
| 1 | About 사진 Innovation과 동일 → 회사/거점에 맞게 | `news-facility.jpg` |
| 2 | Innovation 제목 One-Stop → End-to-End | EN/KO 반영 후 배포 |
| 3 | About 라벨 Company Profile → About | EN 반영 |
| 4 | Innovation/About 섹션 순서 메뉴와 일치 | `site-shell` 순서 수정 |
| 5 | 최종 점검·배포 | i18n·순서·이미지 |
| 6 | 사업: 부품 창고·조립, 완성차 공장 공급 | translations 대규모 수정 |
| 7 | KO hero/카드 부정형 괄호 문구 삭제 | 개별 커밋 |
| 8 | WMS 링크 추가 | brand.ts + header/footer |
| 9 | WMS 메뉴 위치, Client Login / 고객 로그인 | header 레이아웃 분리 |
| 10 | WMS `/login` (자동 로그인 아님) | `WMS_URL` |
| 11 | www 접속 안 됨 | Cloudflare+Vercel (repo 외) |
| 12 | Network 표 Distance/Time 삭제 | `network-section.tsx` |
| 13 | About Location 3도시, Zone 지명 | `about-section` + translations |
| 14 | 인수인계 MD | 본 문서 |
| 15 | 최종 인수인계 MD/ZIP, 시간대별 기록, WMS 영향 없이 기록 관리 | MASTER 최신화 + ZIP 재생성 |

---

## 8. Git 브랜치·PR 정리

| 브랜치/PR | 상태 (문서 작성 시) | 비고 |
|-----------|---------------------|------|
| `main` | **프로덕션 소스** | 모든 기능 머지 대상 |
| `cursor/about-section-facility-image-ec2e` | 원격 존재, `main`에 머지됨 | About 이미지 |
| `cursor/innovation-one-stop-title-ec2e` | 원격 존재, `main`에 머지됨 | Innovation 제목 |
| `cursor/sky1usa-final-ec2e` | 대량 초기 작업, **PR #5** | 홈 리뉴얼 |
| `cursor/sky1usa-homepage-ec2e` | 로컬/원격 잔존 가능 | 새 작업 시 `main`에서 분기 권장 |
| `cursor/homepage-build-d502` | 현재 에이전트 작업 브랜치 | 문서/ZIP 최신화에 사용. 확인 시점에 `main`과 같은 `bdd4b1d`에서 시작 |

**브랜치 정책 (Cloud Agent):** 이번 작업 계열은 `cursor/<설명>-d502` 형식. 과거 이력에는 `-ec2e` 브랜치가 남아 있으나, 새 작업은 현재 런의 브랜치 규칙을 우선한다. 원칙은 feature branch push → PR → `main` 머지이며, WMS 관련 작업은 별도 시스템인지 먼저 확인한다.

---

## 9. 알려진 제약·미해결·주의

1. **ChatGPT/비공개 이미지 URL:** 에이전트 환경에서 403 — PNG는 GitHub upload 또는 `public/images/` 직접 커밋.
2. **Regional OEM PNG 내 거리 숫자:** 코드 삭제 불가, 디자인 파일 교체 필요.
3. **`facility.jpg`와 `warehouse.jpg`:** 동일 바이너리였음 — About은 `news-facility.jpg` 사용.
4. **Hero stats (Acres/sq.ft/평):** About에서 면적 필드 제거 후에도 `hero.stats` 번역은 잔존할 수 있음 — Hero UI에서 미사용이면 무해, 사용 시 About과 불일치 주의.
5. **블로그 라우트:** `/posts/*` 유지 — SEO/사이트맵 정리는 미착수.
6. **포털/WMS 백엔드:** `docs/플랫폼-전략-로드맵.md`, `src/lib/domain/inventory.ts`는 **설계만**.

---

## 10. 후속 에이전트 작업 가이드

### 10.1 홈페이지 문구/이미지만 바꿀 때

1. `src/lib/i18n/translations.ts` (EN `const en`, KO `const ko` **둘 다**)
2. 이미지: `public/images/` + `src/lib/images.ts`
3. `npm run build`
4. `git commit` → `git push -u origin <작업브랜치>` → PR 생성/승인 → `main` 머지
5. Vercel Ready 확인 → `https://sky1usa.com` 강력 새로고침

### 10.2 Regional OEM 지도 교체

```bash
npm run images:regional-oem-map -- ./path/to/your-map.png
git add public/images/regional-oem-locations.png
git commit -m "Update regional OEM map asset"
git push -u origin <작업브랜치>
```

### 10.3 WMS 관련 **홈에서만** 할 수 있는 일

- `WMS_URL` 변경: `src/lib/brand.ts`
- 메뉴 라벨: `translations.ts` → `nav.wms`
- **금지:** WMS 레포/API/DB/인증 로직을 본 저장소에 통합 시도 (별도 프로젝트)

### 10.4 www/DNS 이슈 재발 시

1. `dig www.sky1usa.com CNAME +short` (또는 dnschecker.org)
2. Cloudflare: `www` CNAME, 프록시 OFF
3. Vercel Domains: Valid 여부, Redirect 설정

### 10.5 읽어야 할 기존 문서

- `docs/업데이트-배포-가이드.md`
- `docs/플랫폼-전략-로드맵.md` (Phase 1 포털 이후)

---

## 11. 부록 A — `main` 커밋 목록 (시간 역순, 문서 기준 전체)

```
bdd4b1d 2026-12-29 Add downloadable handover documentation ZIP package
839fd7c 2026-12-29 Add comprehensive homepage handover documentation for agent continuity
ed6834b 2026-08-15 Update About section locations and zone labels
df32174 2026-08-15 Remove Distance and Travel Time columns from OEM plant table
4047d82 2026-06-09 Point Client Login link to WMS sign-in page (/login)
555d845 2026-06-09 Use Korean label 고객 로그인 for Client Login nav item
7e9ba5d 2026-06-09 Rename WMS nav label to Client Login
f2c4b6a 2026-06-09 Move WMS header link between Contact nav and language toggle
0c31f3b 2026-06-09 Add WMS portal link to site header and footer navigation
829d3f5 2026-06-03 Update Korean Innovation section subtitle wording
cc9ac4f 2026-06-03 Remove parenthetical note from Korean parts assembly card copy
3a9b967 2026-06-03 Remove parenthetical note from Korean parts warehouse card copy
ddd70f2 2026-06-03 Simplify Korean hero description intro copy
84579d2 2026-05-28 Reposition copy around automotive parts warehouse, assembly, and plant supply
baf2a23 2026-05-28 Finalize EN/KO Innovation messaging and Korean marquee copy
95fb335 2026-05-28 Polish i18n consistency from final site audit
4abb4e1 2026-05-28 Match page section order to nav: Innovation before About
896e607 2026-05-28 Align About section label with navigation (About)
8bd2531 2026-05-28 Update Korean Innovation section title and subtitle
2d5f834 2026-05-28 Merge Innovation section title update
62580c2 2026-05-28 Set Innovation title to End-to-End logistics solutions headline
ea817d8 2026-05-28 Update Innovation section title to one-stop service messaging
ccb4934 2026-05-28 Use distinct facility image for About section
da13e3d 2026-05-28 Split Contact section subtitle into two paragraphs
db2300e 2026-05-28 Show locale-specific facility area and warehouse units in About section
7c70f7f 2026-05-28 Make Network section subtitle bold
5a3513b 2026-05-28 Refocus Innovation section on logistics, warehouse, and assembly
641e3c3 2026-05-28 Add platform roadmap for homepage, portal, and WMS strategy
a7b4c83 2026-05-29 Add files via upload (regional OEM map)
74a5476 2026-05-28 Add script to replace Regional OEM map with user-provided PNG
4431d9c 2026-05-28 chore: trigger production deploy for Regional OEM map
1e50ead 2026-05-28 Add Regional OEM Locations map to Network section
7688c37 2026-05-28 Remove Southeast automotive corridor map from Network section
… (이전 커밋은 PR #5 및 corridor map 실험, Vercel fix, News/Hero 작업 — git log --oneline main 참고)
94f6e6e 2026-05-22 Merge pull request #5 from SKY-ONE-SOL/cursor/sky1usa-final-ec2e
```

전체 이력: `git log --oneline main`

---

## 12. 부록 B — 환경 변수 (홈 미사용, 향후 포털)

`.env.example` 참고 — **현재 홈 빌드는 필수 env 없음.**

---

## 13. 문서 변경 이력

| 날짜 | 변경 |
|------|------|
| 2026-12-29 11:04 CST | MASTER 인수인계 문서/ZIP 패키지 추가 (`839fd7c`, `bdd4b1d`) |
| 2026-12-29 11:18 CST | 사용자 최종 인수인계 요청에 따라 최신 상태, 브랜치, ZIP 내부 구성, WMS 무영향 조건 보강 |

---

**인수인계 확인 체크리스트 (후속 담당자)**

- [ ] `main` clone, `npm install && npm run build` 성공
- [ ] `docs/업데이트-배포-가이드.md` 숙지
- [ ] WMS는 **링크만** — `wms.sky1usa.com` 레포/배포는 별도 담당
- [ ] 문구 변경 시 EN/KO 동시 수정
- [ ] 프로덕션 확인: apex + www, Client Login → Sign In 페이지
- [ ] Regional OEM PNG 거리 삭제 필요 시 디자인 팀 에셋 요청