# skyone-wms — 정본 인수인계 (외부 저장소)

본 `blog-starter-kit` ZIP에는 WMS **스냅샷**이 포함됩니다. **항상 최신 정본**은 GitHub `SKY-ONE-SOL/skyone-wms`의 `main`을 따르세요.

## 조사 시점 스냅샷 (2026-12-29, Chicago)

| 항목 | 값 |
|------|-----|
| `main` HEAD | `43681a8` (Merge PR #351 — handoff download bundle) |
| 앱 기능 tip | PR #347 (`dea0934`) |

## 정본 Markdown

| 파일 | 용도 |
|------|------|
| `docs/HANDOFF-AGENT-FINAL.md` | WMS 전체 타임라인·도메인·온보딩 (v2.0) |
| `docs/HANDOFF-AGENT-FINAL-2026-12-29.md` | 날짜 스냅샷 (동일 계열) |
| `docs/chat-export-2026-12-29.md` | skyone-wms Cloud Agent 대화 요약 |
| `docs/WMS_FINAL_AGENT_HANDOFF_2026-12-29.md` | PR #121–#128 + Inventory Total 이슈 |

## 브라우저 / raw 다운로드 (저장소 접근 권한 필요)

- HANDOFF MD: https://github.com/SKY-ONE-SOL/skyone-wms/raw/main/docs/HANDOFF-AGENT-FINAL.md
- WMS ZIP: https://github.com/SKY-ONE-SOL/skyone-wms/raw/main/docs/skyone-wms-agent-handoff-2026-12-29.zip
- WMS_FINAL ZIP: https://github.com/SKY-ONE-SOL/skyone-wms/raw/main/docs/WMS_FINAL_AGENT_HANDOFF_2026-12-29.zip
- 안내: https://github.com/SKY-ONE-SOL/skyone-wms/blob/main/docs/README-HANDOFF-DOWNLOAD.md

## 로컬

```bash
git clone git@github.com:SKY-ONE-SOL/skyone-wms.git
cd skyone-wms
npm install
```

WMS 코드 변경·배포는 **skyone-wms** 저장소에서만 수행하세요.