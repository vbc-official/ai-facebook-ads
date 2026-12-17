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
  "slug": "ai-facebook-ads",
  "title": "AI Facebook Ads - Write Facebook ad copy and creative briefs | Viết nội dung và tạo mẫu quảng cáo Facebook",
  "description": "Write Facebook ad copy and creative briefs. Viết nội dung và tạo mẫu quảng cáo Facebook. Target: Advertisers / Nhà quảng cáo.",
  "prompts": [
    "Cần viết Primary Text, Headline, Description cho chiến dịch Facebook/Instagram Ads (Tin nhắn, Chuyển đổi Landing Page, Leads hoặc Tương tác)",
    "Cần triển khai nhiều góc tiếp cận (angles) để A/B testing theo các framework: PAS (Problem-Agitate-Solve), BAB (Before-After-Bridge), Storytelling, hoặc Offer-First",
    "Cần tối ưu 3 dòng đầu tiên (above the fold) để tăng tỷ lệ nhấp *\"Xem thêm\"* và giữ chân người xem trên Newsfeed/Reels"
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
