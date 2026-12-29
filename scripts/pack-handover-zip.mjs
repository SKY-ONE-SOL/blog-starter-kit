#!/usr/bin/env node
import { copyFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const staging = join(root, "docs", ".handover-staging");
const outZip = join(root, "docs", "sky1usa-homepage-handover.zip");

const files = [
  ["docs/인수인계-홈페이지-sky1usa-MASTER.md", "인수인계-홈페이지-sky1usa-MASTER.md"],
  ["docs/부록-main-커밋-전체목록.md", "부록-main-커밋-전체목록.md"],
  ["docs/인수인계-클라우드에이전트-실행이력.md", "인수인계-클라우드에이전트-실행이력.md"],
  ["docs/chat-export-2026-12-29-homepage-handover.md", "chat-export-2026-12-29-homepage-handover.md"],
  ["docs/README-HANDOFF-DOWNLOAD.md", "README-HANDOFF-DOWNLOAD.md"],
  ["docs/업데이트-배포-가이드.md", "업데이트-배포-가이드.md"],
  ["docs/플랫폼-전략-로드맵.md", "플랫폼-전략-로드맵.md"],
  ["README.md", "README-repo.md"],
];

rmSync(staging, { recursive: true, force: true });
mkdirSync(staging, { recursive: true });

for (const [src, dest] of files) {
  copyFileSync(join(root, src), join(staging, dest));
}

rmSync(outZip, { force: true });
execSync(`zip -j "${outZip}" "${staging}"/*`, { stdio: "inherit" });
rmSync(staging, { recursive: true, force: true });

console.log("Wrote", outZip);