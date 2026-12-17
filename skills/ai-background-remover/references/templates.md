# Templates & Worked Example — AI Background Remover

Tài liệu gồm 2 mẫu chuẩn (copy-ready) cho tách nền/thay phông TMĐT và 1 ví dụ thực tế tiếng Việt dành cho người bán hàng.

---

## Template 1: Bảng Quy Cách Xuất File Hàng Loạt Theo Kênh (Batch Export Spec)

```markdown
### QUY CÁCH TÁCH NỀN & XUẤT FILE HÀNG LOẠT
- **Tên lô hàng / SKU:** [VD: Bộ sưu tập bình giữ nhiệt 2026 - 15 SKU]
- **Kênh bán hàng mục tiêu:** [Shopee / TikTok Shop / Lazada / Amazon / Website]
- **Quy tắc khung hình (Framing):**
  - Kích thước: `[2000 x 2000 px]` (tỷ lệ 1:1) hoặc `[1200 x 1500 px]` (tỷ lệ 4:5 cho thời trang)
  - Tỷ lệ chủ thể: Chiếm `80%` chiều cao/rộng khung hình, căn giữa trục dọc
  - Khoảng an toàn (Safe margin): Tối thiểu `10%` mỗi cạnh
- **Cấu hình nền & bóng:**
  - Bản 1 (Ảnh chính sàn TMĐT): Nền trắng `#FFFFFF`, Contact shadow opacity `22%`
  - Bản 2 (Kho thiết kế): Nền trong suốt `RGBA`, không bóng (hoặc bóng tách layer riêng)
- **Định dạng & Đặt tên:**
  - `[SKU]_main_white.jpg` (sRGB, Quality 90%, `< 400 KB`)
  - `[SKU]_cutout.png` (PNG-24, Alpha transparency)
  - `[SKU]_web.webp` (Quality 85%, `< 180 KB`)
```

---

## Template 2: Prompt Thay Phông Lifestyle Giữ Nguyên Ánh Sáng Sản Phẩm

```text
[BACKGROUND REPLACEMENT PROMPT]
Place the exact cutout product in the center-foreground on a [surface: e.g., warm travertine stone podium / light oak wooden table], keeping the product's original shape, label text, colors, and proportions 100% unchanged.
Background environment: [setting: e.g., minimalist bright studio with soft morning sunlight casting gentle window blind shadows on a cream plaster wall].
Lighting & Shadows: Match the soft directional daylight coming from [top-left / top-right], add a realistic subtle contact shadow directly beneath the product base and a soft natural cast shadow extending slightly to the [opposite side]. Clean commercial e-commerce photography, shallow depth of field (f/4), crisp focus on the product.

[NEGATIVE PROMPT]
floating object, harsh fake drop shadow, distorted product label, altered logo, extra objects covering product, cluttered background, neon glow, overexposed highlights.
```

---

## Ví Dụ Thực Tế (Worked Vietnamese Example)

**Tình huống:** Chị Lan bán mỹ phẩm (serum chai thủy tinh trong suốt có ống nhỏ giọt) trên **Shopee Mall** và **TikTok Shop**. Chị tự chụp 12 mẫu chai bằng điện thoại trên bàn gỗ màu nâu tại nhà, ánh sáng đèn phòng hơi vàng. Chị cần xóa nền để đăng ảnh bìa chuẩn nền trắng và làm thêm 1 bộ ảnh đặt trên bục đá sáng sang trọng.

### 1. Chẩn đoán kỹ thuật tách nền
- **Điểm khó nhất:** Thân chai thủy tinh trong suốt có phản chiếu màu bàn gỗ nâu ở đáy chai và phần chữ in siêu nhỏ trên nhãn.
- **Giải pháp:**
  - Dùng chế độ **Alpha Matting + Transparency Preserve** cho phần thân chai thủy tinh, giữ nguyên nhãn chữ không cho AI vẽ lại.
  - Chạy **Color Decontamination** khử ánh nâu/vàng ở viền đáy chai và cân bằng trắng nhẹ để thủy tinh trông trong trẻo hơn.

### 2. Cấu hình xuất 2 bộ ảnh
- **Bộ A — Ảnh chính Shopee/TikTok Shop (`1:1`, `2000 × 2000 px`):**
  - Nền trắng tuyệt đối `#FFFFFF`.
  - Chai serum đặt chính giữa, chiều cao chiếm `80%` khung hình (chừa `10%` trên/dưới để không bị khung Freeship/Voucher của Shopee che mất nắp chai).
  - Thêm **Contact Shadow** mảnh ngay dưới đáy chai (opacity `20%`, blur `6 px`) để chai không bị cảm giác "bay" trên nền trắng.
  - Xuất **JPG (sRGB, 90%)**, đặt tên `serum-01_main.jpg` (`~280 KB`).
- **Bộ B — Ảnh lifestyle thay phông (dùng cho ảnh thứ 2 trong album):**
  - Giữ nguyên file tách nền `serum-01_cutout.png`, ghép lên bục đá travertine màu kem sáng với ánh nắng nhẹ chiếu từ góc trên bên trái.
  - Tạo bóng đổ dài nhẹ về bên phải (`opacity 15%`), giữ phông nền hơi mờ (`f/4`) để nổi bật chai serum.

### 3. Checklist kiểm tra trước khi đăng
- Chữ trên nhãn chai đọc rõ nét, không bị mờ hay biến dạng khi zoom trên điện thoại.
- Đáy chai thủy tinh không còn vệt màu gỗ nâu từ bàn chụp cũ.
