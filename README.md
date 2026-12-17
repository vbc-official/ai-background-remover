# AI Background Remover (`AI-40`)

> **Xóa nền hoặc thay phông ảnh.** — Dành cho **Người bán hàng** | Phân nhóm: **Dễ lan truyền** | Danh mục: `Design, E-commerce`

Xóa nền hoặc thay phông ảnh.

---

## Khi nào sử dụng (When to Use)

- Cần xóa nền ảnh sản phẩm chụp tại nhà (bàn gỗ, nền gạch, phông lộn xộn) để chuyển sang nền trắng tinh hoặc phông studio.
- Gặp lỗi tách nền phổ biến: mất sợi tóc tơ, viền xanh/trắng quanh sản phẩm (color fringing), mất độ trong suốt của chai thủy tinh, túi nilon hoặc ren/voan.
- Cần chuẩn hóa ảnh bìa sản phẩm theo quy định của **Shopee, Lazada, TikTok Shop hoặc Amazon** (nền trắng `#FFFFFF`, tỷ lệ khung hình, khoảng trắng an toàn).
- Muốn thay phông lifestyle (bàn đá marble, bục gỗ, ánh sáng nắng xiên) kèm bóng đổ tiếp xúc (contact shadow) tự nhiên.
- Cần quy trình xuất file hàng loạt (batch export) đúng định dạng PNG, JPG hoặc WebP tối ưu tốc độ tải trang.

## Quy trình thực hiện (Workflow)

1. **Phân tích biên & Vật liệu chủ thể (Edge & Material Analysis):**
2. **Tách nền & Khử viền ám màu (Matting & Color Decontamination):**
3. **Căn chỉnh bố cục & Tỷ lệ khung chuẩn sàn (Framing & E-commerce Compliance):**
4. **Dựng bóng đổ ngữ cảnh (Contextual Shadow Generation):**
5. **Xuất file & Đặt tên hàng loạt (Batch Export Specs):**

## Tài liệu bên trong

- [skills/ai-background-remover/SKILL.md](./skills/ai-background-remover/SKILL.md) — Hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và Checklist kiểm chứng.
- [skills/ai-background-remover/references/templates.md](./skills/ai-background-remover/references/templates.md) — Biểu mẫu copy-ready & ví dụ thực tế tiếng Việt.

---

## Cài đặt (Installation)

```bash
git clone https://github.com/vbc-official/ai-background-remover.git
```

### Antigravity (dạng Plugin)
Chép thư mục `ai-background-remover/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-background-remover\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-background-remover/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (dạng Skill độc lập)
Chép thư mục `skills/ai-background-remover/` vào thư mục skills tương ứng (`~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án).

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** — Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (Cộng đồng Doanh nghiệp Việt Nam).
Thuộc bộ sưu tập [vbc-official/ai-skills](https://github.com/vbc-official/ai-skills).
