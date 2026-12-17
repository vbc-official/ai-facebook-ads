#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

function printPrompts() {
  SKILL_SPEC.prompts.forEach((p, i) => console.log(`${i + 1}. ${p}`));
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
