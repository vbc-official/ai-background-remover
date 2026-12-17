---
name: ai-background-remover
description: "Xóa nền và thay phông ảnh sản phẩm/chân dung cho người bán hàng: tách biên alpha matting mượt (tóc, kính, voan), chuẩn nền trắng sàn TMĐT (Shopee/Lazada/Amazon), tạo bóng đổ tự nhiên và xuất file hàng loạt."
metadata:
  code: "AI-40"
  title: "AI Background Remover"
  group: "Dễ lan truyền"
  priority: null
  target_users: "Người bán hàng"
  menu_categories: ["Design", "E-commerce"]
  version: "1.0.0"
---

# AI Background Remover - Tách nền & Thay phông chuẩn TMĐT

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Skill giúp người bán hàng online xử lý nhanh ảnh sản phẩm và ảnh mẫu thời trang: tách nền sạch biên, giữ nguyên chi tiết phức tạp (tóc bay, vải voan, thủy tinh trong suốt), thay phông đạt chuẩn sàn thương mại điện tử và tạo bóng đổ chân thực để sản phẩm không bị "dán ghép" giả tạo.

## Khi nào kích hoạt (When to Use)

Kích hoạt skill này khi người dùng:
- Cần xóa nền ảnh sản phẩm chụp tại nhà (bàn gỗ, nền gạch, phông lộn xộn) để chuyển sang nền trắng tinh hoặc phông studio.
- Gặp lỗi tách nền phổ biến: mất sợi tóc tơ, viền xanh/trắng quanh sản phẩm (color fringing), mất độ trong suốt của chai thủy tinh, túi nilon hoặc ren/voan.
- Cần chuẩn hóa ảnh bìa sản phẩm theo quy định của **Shopee, Lazada, TikTok Shop hoặc Amazon** (nền trắng `#FFFFFF`, tỷ lệ khung hình, khoảng trắng an toàn).
- Muốn thay phông lifestyle (bàn đá marble, bục gỗ, ánh sáng nắng xiên) kèm bóng đổ tiếp xúc (contact shadow) tự nhiên.
- Cần quy trình xuất file hàng loạt (batch export) đúng định dạng PNG, JPG hoặc WebP tối ưu tốc độ tải trang.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Nếu người dùng chưa nêu rõ yêu cầu, áp dụng **Smart Defaults** tối ưu cho bán hàng online tại Việt Nam:

| Tham số | Mô tả | Smart Default |
|---|---|---|
| Loại chủ thể | Thời trang/tóc, đồ gia dụng cứng, mỹ phẩm/chai lọ trong suốt | Sản phẩm bán lẻ hỗn hợp (cần giữ biên sắc nét + khử viền màu nền cũ) |
| Nền đích (Target BG) | Trong suốt (PNG), trắng tinh `#FFFFFF`, hay phông lifestyle | Nền trắng `#FFFFFF` cho ảnh chính + 1 bản PNG trong suốt để ghép banner |
| Chuẩn sàn TMĐT | Shopee/TikTok Shop (`1:1`), Lazada (`1:1`), Amazon (`#FFFFFF`, ≥85% khung) | Chuẩn **Shopee / TikTok Shop**: `2000 × 2000 px` (tối thiểu `1000 × 1000 px`), nền `#FFFFFF` |
| Bóng đổ (Shadow) | Không bóng, bóng tiếp xúc (contact), hay bóng đổ chéo (drop shadow) | **Contact shadow** mềm ngay dưới đáy sản phẩm (opacity `18-25%`) |
| Định dạng xuất | PNG (nền trong), JPG (nền trắng/nén nhẹ), WebP (website) | **JPG 90%** cho sàn TMĐT + **PNG-24** cho kho thiết kế |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

Thực hiện 5 bước để đảm bảo ảnh tách nền sắc nét như chụp studio:

1. **Phân tích biên & Vật liệu chủ thể (Edge & Material Analysis):**
   - Xác định vùng biên khó: *Biên cứng* (hộp giấy, điện thoại), *Biên lông/tóc* (tóc mẫu, thú nhồi bông), và *Bán trong suốt* (chai thủy tinh, nước hoa, váy voan).
   - Chọn chế độ tách: dùng **Alpha Matting / Hair Refine** cho tóc và lông; dùng **Refraction/Transparency Mask** để giữ ánh sáng xuyên qua thủy tinh thay vì cắt đục.
   - Bảo vệ vùng chữ/nhãn sản phẩm: tuyệt đối không cho AI vẽ lại (regenerate) phần tem nhãn, mã vạch hay logo thương hiệu.
2. **Tách nền & Khử viền ám màu (Matting & Color Decontamination):**
   - Tách mask alpha mượt (tránh răng cưa hoặc feather quá dày gây mờ biên; độ chuyển biên chuẩn `0.5-1.5 px`).
   - Chạy **Edge Decontamination** (khử màu nền cũ bị phản chiếu lên mép sản phẩm, VD: ánh xanh lá/vàng từ mặt bàn cũ hắt vào viền chai nhựa hoặc mép áo trắng).
   - Kiểm tra các lỗ rỗng bên trong (inner holes) như quai túi xách, kẽ ngón tay, khung xe đạp để đảm bảo không sót nền cũ.
3. **Căn chỉnh bố cục & Tỷ lệ khung chuẩn sàn (Framing & E-commerce Compliance):**
   - Đặt chủ thể vào tâm khung hình, chiếm **75%-85%** diện tích khung (để chừa khoảng thở `7.5%-12.5%` mỗi cạnh cho badge giảm giá/freeship của Shopee/TikTok Shop không che mất sản phẩm).
   - Khóa nền trắng tuyệt đối `#FFFFFF` (RGB `255, 255, 255`) cho ảnh chính Amazon/Mall.
4. **Dựng bóng đổ ngữ cảnh (Contextual Shadow Generation):**
   - **Contact Shadow (bắt buộc nếu đặt trên mặt phẳng):** Vẽ dải bóng mảnh, đậm dần sát chân đế sản phẩm (blur `4-8 px`, opacity `20-30%`) để sản phẩm "đứng" vững trên nền, không bị lơ lửng.
   - **Drop/Cast Shadow (tùy chọn cho phông lifestyle):** Căn góc đổ bóng khớp 100% với hướng sáng chính trên sản phẩm (thường lệch 30°-45°) và giảm dần độ đậm theo khoảng cách.
5. **Xuất file & Đặt tên hàng loạt (Batch Export Specs):**
   - Xuất **PNG-24 (RGBA)** nếu cần lưu trữ hoặc ghép banner Canva/Figma.
   - Xuất **JPG (sRGB, quality 88-92%)** cho ảnh nền trắng đăng Shopee/Lazada/Amazon (dung lượng mục tiêu `< 500 KB` để tải nhanh trên 4G).
   - Xuất **WebP (quality 85%)** nếu đăng website bán hàng riêng để tối ưu tốc độ tải trang (LCP).
   - Đặt tên nhất quán theo cấu trúc `[SKU]_[kênh]_[tỉ-lệ].[ext]` (VD: `ao-thun-01_shopee_1x1.jpg`).

### Bảng thông số tách nền & xuất file theo nhóm sản phẩm

| Nhóm sản phẩm | Kỹ thuật tách biên ưu tiên | Bóng đổ khuyến nghị | Định dạng & Kích thước chuẩn |
|---|---|---|---|
| Thời trang / Người mẫu | Alpha Matting + Hair Refine (khử viền xanh/xám trên tóc tơ) | Contact shadow rất nhẹ ở gót giày hoặc bỏ bóng nếu treo móc | `1200 × 1500 px` (4:5) hoặc `2000 × 2000 px` (1:1), JPG 90% |
| Mỹ phẩm / Chai thủy tinh | Transparency & Refraction Mask (giữ ánh sáng xuyên thấu) | Contact shadow mảnh + phản chiếu nhẹ dưới đáy chai | `2000 × 2000 px`, PNG-24 lưu gốc + JPG 92% đăng sàn |
| Đồ gia dụng / Hộp cứng | Hard-edge Mask (feather `0.5 px`), căn thẳng trục đứng | Contact shadow `20-25%` + Drop shadow nhẹ góc 35° | `2000 × 2000 px`, JPG 88-90% (`< 400 KB`) |
| Trang sức / Phụ kiện nhỏ | Macro Edge Refine + khử phản chiếu màu bàn chụp cũ | Contact shadow cực mảnh, tăng nét chi tiết kim loại | `2000 × 2000 px`, PNG-24 hoặc JPG 95% |

### Nguyên tắc không làm (Guardrails)

- Không cắt xén mất phần bóng phản chiếu tự nhiên hoặc quai trong suốt của túi/giày nhựa trong.
- Không dùng bóng đổ đen đặc (opacity `> 40%` hoặc blur quá nhỏ) làm ảnh trông như đồ họa PowerPoint cũ kỹ.
- Không xuất ảnh nền trắng dưới dạng màu xám nhạt (`#F5F5F5` hoặc `#FAFAFA`) khi sàn TMĐT yêu cầu trắng tinh `#FFFFFF` (dễ bị từ chối duyệt ảnh Mall/Amazon).
- Không nén JPG dưới quality `80%` khiến vùng chữ nhỏ trên bao bì sản phẩm bị nhòe hạt.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Phản hồi cho người dùng cần trình bày rõ ràng theo 4 mục:
1. **Chẩn đoán biên & Lỗi cần tránh:** Chỉ ra vùng dễ lỗi (tóc, quai túi, đáy chai thủy tinh) và kỹ thuật xử lý tương ứng.
2. **Thông số tách nền & Phông đích:** Tỷ lệ khung, mã màu nền (`#FFFFFF` hoặc mô tả phông lifestyle), tỷ lệ lấp đầy chủ thể (75-85%), thông số bóng đổ.
3. **Prompt thay phông / Quy trình batch:** Prompt tạo phông nền studio/lifestyle đồng bộ ánh sáng (nếu thay phông AI) + quy tắc đặt tên & xuất file hàng loạt.
4. **Bảng thông số xuất file theo kênh:** PNG, JPG, WebP kèm kích thước pixel và dung lượng khuyến nghị.
5. **Lưu ý kiểm duyệt sàn TMĐT:** Nhắc nhở các lỗi dễ bị sàn từ chối (nền không đạt `#FFFFFF`, có watermark, sản phẩm bị che bởi khung voucher).

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Trước khi bàn giao bộ ảnh, kiểm tra toàn bộ các điểm sau và xem mẫu tại [references/templates.md](./references/templates.md):

- [ ] **Biên sạch tuyệt đối:** Không có viền răng cưa, không sót mảnh nền cũ ở khe quai túi, kẽ tay hoặc lọn tóc.
- [ ] **Không ám màu nền cũ:** Mép sản phẩm không bị viền xám, xanh hoặc vàng phản chiếu từ bàn chụp gốc.
- [ ] **Nguyên vẹn tem nhãn:** Chữ in trên bao bì, logo và chi tiết sản phẩm sắc nét, không bị AI biến dạng.
- [ ] **Bóng đổ hợp lý:** Có contact shadow tự nhiên dưới đáy; hướng bóng trùng khớp với hướng sáng trên thân sản phẩm.
- [ ] **Đạt chuẩn sàn TMĐT:** Nền trắng đúng `#FFFFFF`, sản phẩm chiếm 75-85% khung hình, không bị badge của sàn che mất chi tiết quan trọng.
- [ ] **Đúng hệ màu & dung lượng:** Hệ màu `sRGB`, dung lượng file JPG/WebP nhẹ, không bị bệt chi tiết khi nén.
- [ ] **Đồng bộ cả bộ ảnh (Batch Consistency):** Toàn bộ các SKU trong cùng bộ sưu tập có cùng tỷ lệ lấp đầy, cùng độ đậm bóng đổ và cùng nhiệt độ màu.
- [ ] **Sẵn sàng cho đa kênh:** Đã có đủ bản nền trắng `#FFFFFF` (Shopee/Lazada/Amazon), bản nền trong suốt PNG-24 (ghép banner) và bản WebP (website).
- [ ] **Đặt tên đúng quy chuẩn:** File được đặt tên theo mã SKU và kênh bán để dễ quản lý kho ảnh hàng loạt.
- [ ] **Kiểm tra hiển thị trên di động:** Đã xem thử ảnh bìa ở kích thước thu nhỏ (thumbnail) để chắc chắn sản phẩm nổi bật và rõ nét.
