# SKY ONE SOLUTION — 플랫폼·WMS 통합 인수인계 (MASTER)

| 항목 | 내용 |
|------|------|
| **문서 버전** | 1.0 |
| **작성일** | 2026-12-29 (America/Chicago) |
| **작성 저장소** | `SKY-ONE-SOL/blog-starter-kit` (본 파일·ZIP만 추가, **WMS 앱 코드 미변경**) |
| **대상** | 후속 Cursor Cloud Agent / 개발자 |
| **ZIP 다운로드** | [`docs/skyone-platform-wms-handover-2026-12-29.zip`](./skyone-platform-wms-handover-2026-12-29.zip) |
| **다운로드 안내** | [`docs/README-HANDOFF-DOWNLOAD-통합.md`](./README-HANDOFF-DOWNLOAD-통합.md) |

---

## 0. 필독 — 정본(소스 오브 트루스) 구분

| 영역 | 정본 위치 | 본 문서 역할 |
|------|-----------|--------------|
| **마케팅 홈** (`sky1usa.com`) | `blog-starter-kit` @ `main` | 홈 시간선 + 인프라 → [`인수인계-홈페이지-sky1usa-MASTER.md`](./인수인계-홈페이지-sky1usa-MASTER.md) |
| **WMS 앱** (`wms.sky1usa.com`) | `skyone-wms` @ `main` | 기능·PR·도메인 정본 → `skyone-wms/docs/HANDOFF-AGENT-FINAL.md` |
| **WMS 미해결 이슈 (PR #128)** | `skyone-wms` | [`references/skyone-wms-WMS_FINAL_AGENT_HANDOFF_2026-12-29.md`](./references/skyone-wms-WMS_FINAL_AGENT_HANDOFF_2026-12-29.md) 스냅샷 |
| **플랫폼 전략** | `blog-starter-kit/docs/플랫폼-전략-로드맵.md` | 홈·포털·WMS 장기 설계 |
| **DB 스키마** | `skyone-wms/supabase/migrations/` | 파일 목록 → [`references/skyone-wms-migration-filenames.txt`](./references/skyone-wms-migration-filenames.txt) |

**시간 표기:** 본문 **America/Chicago** (CST/CDT). Git 커밋 괄호 안 `Z`는 UTC.

**WMS 런타임 변경 금지:** 인수인계 작업은 **Markdown·ZIP·본 저장소 문서만** 추가한다. `skyone-wms` 코드/배포/Supabase DDL은 이 패키지에서 건드리지 않는다.

---

## 1. 한 줄 요약

SKY ONE은 **(1) 홈페이지** `sky1usa.com`, **(2) WMS** `wms.sky1usa.com`, **(3) PostgreSQL(Supabase)** 로 나뉜다. 홈은 WMS에 **로그인 URL 링크만** 제공하고, WMS는 **별도 GitHub 저장소**에서 Next.js 15 + Supabase로 운영 중이다(기능은 PR #347까지, 문서는 #351까지 조사). 사용자는 GitHub·Supabase에 `skyone-wms`를 만들었으며, 후속 에이전트는 **먼저 `skyone-wms` clone 및 `HANDOFF-AGENT-FINAL.md`** 로 이어가면 된다.

---

## 2. 시스템 맵

```mermaid
flowchart LR
  subgraph public [공개·고객]
    WEB[sky1usa.com<br/>blog-starter-kit]
    WMS[wms.sky1usa.com<br/>skyone-wms]
  end
  subgraph data [데이터]
    SB[(Supabase Postgres<br/>fsygksujdhfqrwbadzks)]
  end
  WEB -->|Client Login 링크만| WMS
  WMS --> SB
```

| URL | GitHub | Vercel / 호스팅 | 역할 |
|-----|--------|-----------------|------|
| https://sky1usa.com | `SKY-ONE-SOL/blog-starter-kit` | Vercel `blog-starter-kit` | 마케팅, 한·영 |
| https://wms.sky1usa.com/login | `SKY-ONE-SOL/skyone-wms` | Vercel (homepage 필드: `skyone-wms.vercel.app`) | WMS + 고객 조회 |
| — | — | Supabase `skyone-wms` (대시보드) | DB·Auth (WMS와 동일 프로젝트 연결) |

**홈 → WMS 연동 (유일한 코드 접점):**

```5:5:src/lib/brand.ts
export const WMS_URL = "https://wms.sky1usa.com/login";
```

라벨: EN `Client Login` / KO `고객 로그인` (`src/lib/i18n/translations.ts`).

---

## 3. 새 에이전트 라우팅 (어디서 시작할지)

| 사용자 요청 | clone 대상 | 읽을 문서 (순서) |
|-------------|------------|------------------|
| 홈 문구·이미지·DNS | `blog-starter-kit` | 홈 MASTER → 배포 가이드 |
| WMS 기능·재고·출고 | `skyone-wms` | `HANDOFF-AGENT-FINAL.md` → `.cursor/rules/cloud-agent-deploy-workflow.mdc` |
| Supabase 마이그레이션 | `skyone-wms` | `docs/SUPABASE_SETUP.md` + `supabase/migrations/` |
| “GitHub/Supabase 만들었는데 다음?” (온보딩) | `skyone-wms` | 본 문서 §9 + WMS README |
| Inventory Total 5,000/500 버그 | `skyone-wms` | `references/skyone-wms-WMS_FINAL_AGENT_HANDOFF_2026-12-29.md` §2 |

**skyone-wms `main` HEAD (조사 시점, UTC 2026-12-29 17:09Z):** `43681a8` — PR #351 문서 번들  
**앱 기능 tip (문서 v2.0 기준):** PR #347 `dea0934` + deploy trigger `a35d883` (2026-08-06)

---

## 4. 시간대별 통합 타임라인

### Phase 0 — 2026-05-21 ~ 05-29: 홈페이지 구축·전략 문서

| 시기 (Chicago) | 저장소 | 사건 |
|----------------|--------|------|
| 2026-05-28 | blog-starter-kit | `docs/플랫폼-전략-로드맵.md` 추가 — 홈+포털+WMS 로드맵 (`641e3c3`) |
| 2026-05-28 ~ 29 | blog-starter-kit | Network OEM 지도, Innovation/About i18n, 부품 창고·조립 메시지 정렬 |
| 2026-05-22 | blog-starter-kit | PR #5 머지 — sky1usa.com 홈 구조 (`94f6e6e`) |

상세: [`인수인계-홈페이지-sky1usa-MASTER.md`](./인수인계-홈페이지-sky1usa-MASTER.md) §6.

---

### Phase 1 — 2026-06-03: WMS 저장소·Supabase 프로젝트 부트스트랩

| UTC | PR | 내용 |
|-----|-----|------|
| 2026-06-03 21:43Z | — | `skyone-wms` **Initial commit** (`f6ca790`) |
| 22:26Z | #1 | WMS Phase 1 foundation (auth UI, dashboard shell) |
| 23:01Z | #2 | Vercel build fix |
| 23:07Z | #3 | Supabase cookie types |
| 23:17Z | #4 | SKY ONE branding |
| **23:19Z** | **#5** | **Supabase 프로젝트 `fsygksujdhfqrwbadzks` 연결** |
| 2026-06-04 | #6 | Migrations GitHub/CLI 정리 |

**사용자 스크린샷(2026-12-29):** Supabase 조직에 프로젝트명 `skyone-wms` 생성 — WMS README의 ref와 동일 계열로 이해하면 된다. 키·마이그레이션은 **WMS 저장소 절차**가 정본이다.

---

### Phase 2 — 2026-06-10 ~ 06-22: 재고·반품·Outbound Pick (`-e4fb` 대량 PR)

| Chicago (대략) | PR 범위 | 테마 |
|----------------|---------|------|
| 06-10 | #129–#140 | On-hand total, inbound replacement |
| 06-11 | #141–#178 | Returns, defect, reopen, dashboard |
| 06-12 ~ 17 | #179–#193 | OR inventory repair |
| **06-18** | **#215–#228** | Reopen repair, **multi-line pick**, unit/hint, wheel block, EN validation |
| 06-19 ~ 22 | #229–#258 | Pick wheel capture, **Shipment** 모듈 |

**도메인 정본:** `skyone-wms/docs/HANDOFF-AGENT-FINAL.md` §5–§8.

---

### Phase 3 — 2026-06-10 (병행): Return/Defect/Inventory 집중 (`-4543`)

| Chicago | PR | 한 줄 |
|---------|-----|--------|
| 12:04 PM CDT | #121 | Outbound Return 완료 시 defect 자동 Scrap 종료 중지 |
| 12:04 PM | #122 | Inventory edit: location/qty/lot 만 |
| 12:05 PM | #123 | Outbound Return 폼 필드 순서·검색 |
| 12:51 PM | #124 | OR complete 시 linked defect qty 미변경 |
| 1:11 PM | #125 | Defect fully accounted 시 Close |
| 1:17 PM | #126 | Defect 표에 Return # |
| 1:22 PM | #127 | Pending Return 전 필드 편집 |
| **1:32 PM** | **#128** | On-hand 상단 표 product 집계 (**Total Qty 버그 후보**, §5 참고) |

상세: [`references/skyone-wms-WMS_FINAL_AGENT_HANDOFF_2026-12-29.md`](./references/skyone-wms-WMS_FINAL_AGENT_HANDOFF_2026-12-29.md) §3.

---

### Phase 4 — 2026-07-14 ~ 08-06: BOM·Assembly·Tenant·Settings

| 기간 | PR (대표) | 내용 |
|------|-----------|------|
| 07-14 ~ 22 | #262–#297 | BOM/Components, customer view-only |
| 07-23 ~ 31 | #298–#333 | Assembly schedules, FG outbound only, integer EA |
| **08-06** | **#334–#347** | **Tenant RLS**, Settings/Users (service role), dashboard assembly, inline table expand |

**운영 체크리스트 (미확인 가능):**

- Vercel `SUPABASE_SERVICE_ROLE_KEY` (Production)
- Supabase에 `20260731120000_tenant_rls_isolation.sql` 적용 여부
- `20240630100001_outbound_pick_lines.sql` 적용 여부

---

### Phase 5 — 2026-06-09 · 2026-08-15: 홈 ↔ WMS 연결·홈 유지보수

| 날짜 | 저장소 | 내용 |
|------|--------|------|
| 2026-06-09 | blog-starter-kit | Header/Footer **Client Login** → WMS (`0c31f3b` … `4047d82`, `/login`) |
| 2026-07-21 (대화) | 인프라 | `www.sky1usa.com` Cloudflare+Vercel (repo 변경 없음) |
| 2026-08-15 | blog-starter-kit | Network 표 Distance 제거, About 3도시 (`ed6834b`) |

---

### Phase 6 — 2026-12-29 (CST): 문서화·본 스레드

| 시각 (Chicago) | 채널 | 내용 |
|----------------|------|------|
| 오전 | **blog-starter-kit 채팅** | GitHub `skyone-wms` + Supabase 프로젝트 생성 후 **다음 단계** 질의 → 온보딩 체크리스트 응답 |
| 오전 | blog-starter-kit | 홈 인수인계 MASTER + `sky1usa-homepage-handover.zip` (`839fd7c`, `bdd4b1d`) |
| 09:03–11:09 | skyone-wms | PR **#348–#351** — HANDOFF v2, chat export, ZIP, `WMS_FINAL_AGENT_HANDOFF` |
| **11:11 AM** | **blog-starter-kit** | **본 요청** — 시간대별 통합 인수인계 MD + **플랫폼 ZIP** (WMS 코드 무영향) |

**본 스레드 대화 내보내기:** [`chat-export-2026-12-29-blog-starter-kit.md`](./chat-export-2026-12-29-blog-starter-kit.md)

---

## 5. 알려진 미해결 이슈 (WMS — 코드 수정은 후속 에이전트)

**증상:** Inventory 상단 집계 행 — Inbound 5,000, Outbound 500 인데 Total Qty **5,000** (기대 **4,500**).

**원인(분석):** PR #128 `aggregateInquiryResultsByProduct()` 가 location별 `totalQty`를 **합산**하여, outbound가 다른 location에 있으면 product-level total이 틀어짐.

**수정 후보 파일:** `lib/wms/inventory-inquiry.ts` — 집계 후 `totalQty = max(0, inbound - outbound - defect - return)` 재계산.

**브랜치 예시:** `cursor/fix-onhand-aggregate-total-4543` from `origin/main`.

전문: [`references/skyone-wms-WMS_FINAL_AGENT_HANDOFF_2026-12-29.md`](./references/skyone-wms-WMS_FINAL_AGENT_HANDOFF_2026-12-29.md) §2·§7.

---

## 6. Supabase — 마이그레이션 인덱스 (47개)

WMS 정본 디렉터리: `skyone-wms/supabase/migrations/`.

**신규 에이전트 필수 확인 파일 (요약):**

| 파일 | 목적 |
|------|------|
| `20240604000002_wms_core_schema.sql` | 핵심 WMS 테이블 |
| `20240630100001_outbound_pick_lines.sql` | Multi-line pick |
| `20240631000001_shipment_core.sql` | Shipment |
| `20240722000001_bom_components.sql` 등 | BOM/Assembly |
| `20260731120000_tenant_rls_isolation.sql` | Customer tenant |

전체 파일명 목록: [`references/skyone-wms-migration-filenames.txt`](./references/skyone-wms-migration-filenames.txt).

**CLI (WMS repo):** `npm run supabase:link` → `npm run supabase:push` → `npm run supabase:types` (README·`docs/SUPABASE_SETUP.md`).

---

## 7. WMS 모듈·역할 (요약)

`docs/WMS_FEATURES.md` 기준 메뉴: Customers, Products, Locations, Inventory, Inbound, Outbound, Damage, Returns, Reports, Settings, Dashboard.

**역할:** `admin` | `warehouse_manager` | `operator` | `customer` — Customer는 #334 이후 **read-only + tenant scope**.

**배포 정책:** `.cursor/rules/cloud-agent-deploy-workflow.mdc` — **merge 후 프로덕션 확인은 사용자가 배포를 요청할 때만**.

---

## 8. 홈페이지에서 WMS 관련 **할 수 있는 일 / 금지**

| 허용 | 금지 |
|------|------|
| `WMS_URL` 변경 (`src/lib/brand.ts`) | WMS API·Auth·DB 로직을 blog-starter-kit에 통합 |
| 로그인 메뉴 라벨 (`translations.ts`) | `wms.sky1usa.com` 배포 설정을 홈 repo에서 변경 |

---

## 9. “GitHub + Supabase 만들었는데 다음?” 체크리스트 (온보딩)

이미 **skyone-wms**가 Phase 2 수준까지 진행된 상태이므로, “빈 프로젝트”가 아니라 **이어 받기**에 가깝다.

1. `git clone` `SKY-ONE-SOL/skyone-wms` → `npm install`
2. Supabase Dashboard → API keys → `.env.local` (WMS README)
3. `npm run supabase:push` (또는 SQL Editor로 migrations)
4. `npm run dev` → 로컬 로그인 확인
5. Vercel env (anon + **service_role** + `NEXT_PUBLIC_APP_URL`)
6. `docs/HANDOFF-AGENT-FINAL.md` §1 체크리스트
7. 홈 연동 확인: `sky1usa.com` → Client Login → Sign In

신규 greenfield가 아닌 **운영/개선**이면 §5 미해결 Inventory 집계부터 우선할 수 있다.

---

## 10. ZIP 패키지 구성

파일: **`docs/skyone-platform-wms-handover-2026-12-29.zip`**

| ZIP 내 파일 | 설명 |
|-------------|------|
| `00-README-HANDOFF-DOWNLOAD.md` | 다운로드·정본 링크 |
| `인수인계-플랫폼-WMS-통합-MASTER.md` | **본 문서** |
| `인수인계-홈페이지-sky1usa-MASTER.md` | 홈 전용 인수인계 |
| `플랫폼-전략-로드맵.md` | 장기 전략 |
| `chat-export-2026-12-29-blog-starter-kit.md` | 본 채팅 스레드 |
| `skyone-wms-WMS_FINAL_AGENT_HANDOFF_2026-12-29.md` | WMS 미해결·PR121–128 상세 (스냅샷) |
| `skyone-wms-migration-filenames.txt` | 47 migrations |
| `skyone-wms-정본-외부-링크.md` | HANDOFF v2 ZIP raw URL |

**WMS 전체 HANDOFF v2 (680줄+):** GitHub private이면 clone 후 `docs/HANDOFF-AGENT-FINAL.md` 또는  
https://github.com/SKY-ONE-SOL/skyone-wms/raw/main/docs/skyone-wms-agent-handoff-2026-12-29.zip

**재생성:**

```bash
node scripts/pack-platform-wms-handover-zip.mjs
```

---

## 11. 문서 이력

| 버전 | 날짜 (Chicago) | 변경 |
|------|----------------|------|
| 1.0 | 2026-12-29 | 통합 MASTER + 플랫폼 ZIP, blog-starter-kit 스레드 반영, WMS HEAD `43681a8` 조사 |

---

## 12. 후속 담당자 확인 체크리스트

- [ ] ZIP 또는 본 MD 다운로드 완료
- [ ] 작업 유형에 맞는 repo clone (`blog-starter-kit` vs `skyone-wms`)
- [ ] WMS 작업 시 `HANDOFF-AGENT-FINAL.md` 정본 확인 (본 ZIP은 **보조**)
- [ ] Supabase migration 적용 상태 확인
- [ ] 홈 작업 시 WMS는 **링크만** 수정
- [ ] Inventory Total 집계 이슈 인지 (§5)

*통합 인수인계서 끝.*