# AI Facebook Ads

> **EN:** Write Facebook ad copy and creative briefs | **VI:** Viết nội dung và tạo mẫu quảng cáo Facebook
> **Target Users / Đối tượng:** Advertisers / Nhà quảng cáo | **Group:** Việt Nam | **Categories:** `Marketing, E-commerce, Made for Vietnam`

Write Facebook ad copy and creative briefs. Viết nội dung và tạo mẫu quảng cáo Facebook.

---

## When to Use / Khi nào sử dụng

- Cần viết Primary Text, Headline, Description cho chiến dịch Facebook/Instagram Ads (Tin nhắn, Chuyển đổi Landing Page, Leads hoặc Tương tác).
- Cần triển khai nhiều góc tiếp cận (angles) để A/B testing theo các framework: **PAS** (Problem-Agitate-Solve), **BAB** (Before-After-Bridge), **Storytelling**, hoặc **Offer-First**.
- Cần tối ưu **3 dòng đầu tiên (above the fold)** để tăng tỷ lệ nhấp *"Xem thêm"* và giữ chân người xem trên Newsfeed/Reels.
- Cần viết **Creative Brief** cho designer/editor theo chuẩn tỷ lệ `1:1`, `4:5` (Feed) và `9:16` (Reels/Stories), đồng bộ với phễu Pixel/CAPI.
- Cần rà soát bài quảng cáo trước khi lên camp để tránh bị từ chối hoặc khóa tài khoản do lỗi chính sách Meta (cam kết 100%, body shaming, thuộc tính cá nhân, từ ngữ nhạy cảm).

## Workflow / Quy trình thực hiện

1. **Xác định tầng phễu & góc tiếp cận (Angle)**:
2. **Thiết kế Hook 3 dòng đầu (Above the Fold)**:
3. **Phát triển thân bài, CTA & Headline**:
4. **Lập Creative Brief đa tỷ lệ**:
5. **Kiểm duyệt Facebook Ad Policy**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-facebook-ads/SKILL.md](./skills/ai-facebook-ads/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-facebook-ads/references/templates.md](./skills/ai-facebook-ads/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-facebook-ads.git
```

### Antigravity (Plugin)
Copy `ai-facebook-ads/` into your plugins directory / Chép thư mục `ai-facebook-ads/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-facebook-ads\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-facebook-ads/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-facebook-ads/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-facebook-ads/SKILL.md` and bilingual templates in `skills/ai-facebook-ads/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Cần viết Primary Text, Headline, Description cho chiến dịch Facebook/Instagram Ads (Tin nhắn, Chuyển đổi Landing Page, Leads hoặc Tương tác)"*
- *"Cần triển khai nhiều góc tiếp cận (angles) để A/B testing theo các framework: PAS (Problem-Agitate-Solve), BAB (Before-After-Bridge), Storytelling, hoặc Offer-First"*
- *"Cần tối ưu 3 dòng đầu tiên (above the fold) để tăng tỷ lệ nhấp *"Xem thêm"* và giữ chân người xem trên Newsfeed/Reels"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
