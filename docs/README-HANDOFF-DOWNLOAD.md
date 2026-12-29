# 인수인계 문서 — 다운로드 안내

**마지막 갱신:** 2026-12-29 11:29 CST  
**대상:** sky1usa.com **마케팅 홈페이지** (`blog-starter-kit`). WMS 앱(`wms.sky1usa.com`)은 포함하지 않습니다.

---

## 1. ZIP 한 번에 받기 (권장)

| 방법 | 경로 |
|------|------|
| 저장소 내 | `docs/sky1usa-homepage-handover.zip` |
| GitHub raw (`main` 머지 후) | https://github.com/SKY-ONE-SOL/blog-starter-kit/raw/main/docs/sky1usa-homepage-handover.zip |
| Cloud Agent 아티팩트 (본 실행) | `/opt/cursor/artifacts/sky1usa-homepage-handover.zip` |

### ZIP 재생성 (문서 수정 후)

```bash
npm run docs:handover-zip
```

### ZIP 내 파일 (7종)

| 파일명 | 설명 |
|--------|------|
| `인수인계-홈페이지-sky1usa-MASTER.md` | **정본** — 시간대별 타임라인·구조·운영 |
| `부록-main-커밋-전체목록.md` | `main` 95커밋 전체 (CST/UTC) |
| `인수인계-클라우드에이전트-실행이력.md` | Cloud Agent·PR·브랜치 |
| `chat-export-2026-12-29-homepage-handover.md` | 2026-12-29 대화 요약 |
| `업데이트-배포-가이드.md` | 로컬·Vercel 배포 |
| `플랫폼-전략-로드맵.md` | 홈·포털·WMS 장기 설계 (홈 외) |
| `README-repo.md` | 저장소 README 복사본 |

---

## 2. 단일 MD만 받기

정본: `docs/인수인계-홈페이지-sky1usa-MASTER.md`

---

## 3. WMS 통합 인수인계 (별도 패키지)

홈 레포의 open PR **#6** (`cursor/platform-wms-handover-zip-ba36`)는 **문서·로드맵**용이며 WMS 운영 코드를 바꾸지 않습니다. WMS 앱 정본은 별도 저장소입니다. 홈만 담당하면 본 ZIP으로 충분합니다.

---

## 4. 읽는 순서 (신규 에이전트)

1. MASTER  
2. `인수인계-클라우드에이전트-실행이력.md`  
3. `업데이트-배포-가이드.md`  
4. 필요 시 `부록-main-커밋-전체목록.md`