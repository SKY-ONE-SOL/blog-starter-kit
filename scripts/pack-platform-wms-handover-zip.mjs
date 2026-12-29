#!/usr/bin/env node
import { copyFileSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const staging = join(root, "docs", ".platform-handover-staging");
const outZip = join(root, "docs", "skyone-platform-wms-handover-2026-12-29.zip");

const files = [
  ["docs/README-HANDOFF-DOWNLOAD-통합.md", "00-README-HANDOFF-DOWNLOAD.md"],
  ["docs/인수인계-플랫폼-WMS-통합-MASTER.md", "인수인계-플랫폼-WMS-통합-MASTER.md"],
  ["docs/인수인계-홈페이지-sky1usa-MASTER.md", "인수인계-홈페이지-sky1usa-MASTER.md"],
  ["docs/플랫폼-전략-로드맵.md", "플랫폼-전략-로드맵.md"],
  ["docs/chat-export-2026-12-29-blog-starter-kit.md", "chat-export-2026-12-29-blog-starter-kit.md"],
  [
    "docs/references/skyone-wms-WMS_FINAL_AGENT_HANDOFF_2026-12-29.md",
    "skyone-wms-WMS_FINAL_AGENT_HANDOFF_2026-12-29.md",
  ],
  [
    "docs/references/skyone-wms-migration-filenames.txt",
    "skyone-wms-migration-filenames.txt",
  ],
  [
    "docs/references/skyone-wms-정본-외부-링크.md",
    "skyone-wms-정본-외부-링크.md",
  ],
];

rmSync(staging, { recursive: true, force: true });
mkdirSync(staging, { recursive: true });

for (const [src, dest] of files) {
  const from = join(root, src);
  if (!existsSync(from)) {
    console.warn("Skip missing:", src);
    continue;
  }
  copyFileSync(from, join(staging, dest));
}

rmSync(outZip, { force: true });
execSync(`zip -j "${outZip}" "${staging}"/*`, { stdio: "inherit" });
rmSync(staging, { recursive: true, force: true });

console.log("Wrote", outZip);