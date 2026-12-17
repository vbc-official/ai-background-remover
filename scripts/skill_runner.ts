import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-background-remover",
  "title": "AI Background Remover - Remove or replace photo backgrounds cleanly | Xóa nền hoặc thay phông ảnh",
  "description": "Remove or replace photo backgrounds cleanly. Xóa nền hoặc thay phông ảnh. Target: Sellers / Người bán hàng.",
  "prompts": [
    "Cần xóa nền ảnh sản phẩm chụp tại nhà (bàn gỗ, nền gạch, phông lộn xộn) để chuyển sang nền trắng tinh hoặc phông studio",
    "Gặp lỗi tách nền phổ biến: mất sợi tóc tơ, viền xanh/trắng quanh sản phẩm (color fringing), mất độ trong suốt của chai thủy tinh, túi nilon hoặc ren/voan",
    "Cần chuẩn hóa ảnh bìa sản phẩm theo quy định của Shopee, Lazada, TikTok Shop hoặc Amazon (nền trắng #FFFFFF, tỷ lệ khung hình, khoảng trắng an toàn)"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
