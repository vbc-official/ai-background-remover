# AI Background Remover

> **EN:** Remove or replace photo backgrounds cleanly | **VI:** Xóa nền hoặc thay phông ảnh
> **Target Users / Đối tượng:** Sellers / Người bán hàng | **Group:** Dễ lan truyền | **Categories:** `Design, E-commerce`

Remove or replace photo backgrounds cleanly. Xóa nền hoặc thay phông ảnh.

---

## When to Use / Khi nào sử dụng

- Cần xóa nền ảnh sản phẩm chụp tại nhà (bàn gỗ, nền gạch, phông lộn xộn) để chuyển sang nền trắng tinh hoặc phông studio.
- Gặp lỗi tách nền phổ biến: mất sợi tóc tơ, viền xanh/trắng quanh sản phẩm (color fringing), mất độ trong suốt của chai thủy tinh, túi nilon hoặc ren/voan.
- Cần chuẩn hóa ảnh bìa sản phẩm theo quy định của **Shopee, Lazada, TikTok Shop hoặc Amazon** (nền trắng `#FFFFFF`, tỷ lệ khung hình, khoảng trắng an toàn).
- Muốn thay phông lifestyle (bàn đá marble, bục gỗ, ánh sáng nắng xiên) kèm bóng đổ tiếp xúc (contact shadow) tự nhiên.
- Cần quy trình xuất file hàng loạt (batch export) đúng định dạng PNG, JPG hoặc WebP tối ưu tốc độ tải trang.

## Workflow / Quy trình thực hiện

1. Bảng thông số tách nền & xuất file theo nhóm sản phẩm
2. Nguyên tắc không làm (Guardrails)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-background-remover/SKILL.md](./skills/ai-background-remover/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-background-remover/references/templates.md](./skills/ai-background-remover/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-background-remover.git
```

### Antigravity (Plugin)
Copy `ai-background-remover/` into your plugins directory / Chép thư mục `ai-background-remover/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-background-remover\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-background-remover/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-background-remover/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-background-remover/SKILL.md` and bilingual templates in `skills/ai-background-remover/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Cần xóa nền ảnh sản phẩm chụp tại nhà (bàn gỗ, nền gạch, phông lộn xộn) để chuyển sang nền trắng tinh hoặc phông studio"*
- *"Gặp lỗi tách nền phổ biến: mất sợi tóc tơ, viền xanh/trắng quanh sản phẩm (color fringing), mất độ trong suốt của chai thủy tinh, túi nilon hoặc ren/voan"*
- *"Cần chuẩn hóa ảnh bìa sản phẩm theo quy định của Shopee, Lazada, TikTok Shop hoặc Amazon (nền trắng #FFFFFF, tỷ lệ khung hình, khoảng trắng an toàn)"*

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
