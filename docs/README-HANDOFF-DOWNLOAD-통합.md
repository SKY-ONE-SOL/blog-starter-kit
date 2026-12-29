# 플랫폼·WMS 인수인계 — 다운로드 안내

**갱신:** 2026-12-29 (America/Chicago)  
**성격:** 문서·ZIP만. WMS 애플리케이션/DB/배포에는 **영향 없음**.

---

## 1. 이 저장소(`blog-starter-kit`)에서 받기

### ZIP (권장)

| 패키지 | 경로 | 포함 내용 |
|--------|------|-----------|
| **플랫폼·WMS 통합** | [`skyone-platform-wms-handover-2026-12-29.zip`](./skyone-platform-wms-handover-2026-12-29.zip) | 통합 MASTER, 홈 MASTER, 로드맵, 채팅 export, WMS 스냅샷, migration 목록 |
| 홈페이지만 | [`sky1usa-homepage-handover.zip`](./sky1usa-homepage-handover.zip) | sky1usa.com 전용 |

Cursor / VS Code: `docs` 폴더에서 ZIP 우클릭 → **Download** (환경에 따라).

### 단일 Markdown

| 문서 |
|------|
| [`인수인계-플랫폼-WMS-통합-MASTER.md`](./인수인계-플랫폼-WMS-통합-MASTER.md) |
| [`인수인계-홈페이지-sky1usa-MASTER.md`](./인수인계-홈페이지-sky1usa-MASTER.md) |

### ZIP 재생성 (개발자)

```bash
node scripts/pack-platform-wms-handover-zip.mjs
node scripts/pack-handover-zip.mjs   # 홈 ZIP
```

---

## 2. WMS 저장소(`skyone-wms`) 정본

WMS 기능·PR·Outbound Pick·Tenant 등 **상세 정본**은 별도 repo:

- [`docs/HANDOFF-AGENT-FINAL.md`](https://github.com/SKY-ONE-SOL/skyone-wms/blob/main/docs/HANDOFF-AGENT-FINAL.md)
- ZIP: https://github.com/SKY-ONE-SOL/skyone-wms/raw/main/docs/skyone-wms-agent-handoff-2026-12-29.zip

요약·링크: [`references/skyone-wms-정본-외부-링크.md`](./references/skyone-wms-정본-외부-링크.md)

---

## 3. 새 에이전트 읽는 순서

1. `인수인계-플랫폼-WMS-통합-MASTER.md` §3 (어느 repo인지)
2. WMS 작업 → `skyone-wms` clone + `HANDOFF-AGENT-FINAL.md`
3. 홈 작업 → `인수인계-홈페이지-sky1usa-MASTER.md`
4. Inventory Total 5,000/500 → `references/skyone-wms-WMS_FINAL_AGENT_HANDOFF_2026-12-29.md` (동봉 시)