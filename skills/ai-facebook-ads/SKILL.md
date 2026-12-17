---
name: ai-facebook-ads
description: Viết nội dung quảng cáo Facebook (Meta Ads) theo các framework chuyển đổi cao (PAS, BAB, Storytelling, Offer-First), tối ưu 3 dòng đầu trước nút Xem thêm, kèm creative brief đa tỷ lệ và kiểm tra tuân thủ chính sách quảng cáo Facebook.
metadata:
  code: AI-24
  title: "AI Facebook Ads"
  group: "Việt Nam"
  priority: null
  target_users: "Nhà quảng cáo"
  menu_categories: ["Marketing", "E-commerce", "Made for Vietnam"]
  version: "1.0.0"
---

# AI Facebook Ads

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Trợ lý sáng tạo nội dung và thiết kế mẫu quảng cáo Facebook (Meta Ads) tối ưu cho thị trường Việt Nam. Kết hợp cấu trúc copywriting chuyển đổi, móc câu 3 dòng đầu trước nút *"Xem thêm"*, định hướng hình ảnh/video (Creative Brief) và kiểm soát rủi ro vi phạm chính sách quảng cáo Meta.

## Khi nào kích hoạt (When to Use)

- Cần viết Primary Text, Headline, Description cho chiến dịch Facebook/Instagram Ads (Tin nhắn, Chuyển đổi Landing Page, Leads hoặc Tương tác).
- Cần triển khai nhiều góc tiếp cận (angles) để A/B testing theo các framework: **PAS** (Problem-Agitate-Solve), **BAB** (Before-After-Bridge), **Storytelling**, hoặc **Offer-First**.
- Cần tối ưu **3 dòng đầu tiên (above the fold)** để tăng tỷ lệ nhấp *"Xem thêm"* và giữ chân người xem trên Newsfeed/Reels.
- Cần viết **Creative Brief** cho designer/editor theo chuẩn tỷ lệ `1:1`, `4:5` (Feed) và `9:16` (Reels/Stories), đồng bộ với phễu Pixel/CAPI.
- Cần rà soát bài quảng cáo trước khi lên camp để tránh bị từ chối hoặc khóa tài khoản do lỗi chính sách Meta (cam kết 100%, body shaming, thuộc tính cá nhân, từ ngữ nhạy cảm).

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Nếu người dùng chỉ đưa mô tả ngắn gọn, áp dụng mặc định thông minh và hỏi tối đa 3 thông tin còn thiếu nếu thực sự cần:

- **Sản phẩm/Dịch vụ & USP (`offer`)**: Tên sản phẩm, lợi ích cốt lõi, mức giá hoặc ưu đãi (giảm giá, freeship, quà tặng, bảo hành).
- **Chân dung khách hàng (`audience`)**: Độ tuổi, giới tính, nỗi đau (pain point) hoặc khao khát chính tại Việt Nam.
- **Mục tiêu chiến dịch & Phễu (`funnel_stage`)**: Mặc định `TOFU/MOFU` (Thu hút & Chuyển đổi tin nhắn/đơn hàng). Gắn sự kiện tương ứng (`ViewContent`, `Lead`, `Purchase` qua Pixel/CAPI).
- **Định dạng Creative (`format`)**: Mặc định đề xuất cả Ảnh (`1:1` / `4:5`) và Video ngắn/Reels (`9:16`).
- **Ngành hàng nhạy cảm (`compliance_check`)**: Tự động bật chế độ lọc policy nghiêm ngặt nếu thuộc nhóm mỹ phẩm, thực phẩm chức năng, tài chính, bất động sản, thẩm mỹ.

### Quy tắc tuân thủ & Tối ưu hiển thị (Meta Policy & Fold Rules)

- **Quy tắc 3 dòng đầu (Before "Xem thêm")**: Trên mobile, Facebook cắt văn bản sau khoảng 3 dòng (~110-125 ký tự). Dòng 1 phải tạo sự chú ý, dòng 2 nêu vấn đề/lợi ích, dòng 3 là cầu nối kích thích bấm *"Xem thêm"* hoặc nêu ưu đãi chính.
- **Tránh lỗi Thuộc tính cá nhân (Personal Attributes)**: Không viết *"Bạn đang bị hói / Bạn thừa cân / Bạn đang nợ xấu"*. Chuyển sang ngôi thứ ba hoặc mô tả giải pháp (*"Giải pháp cho mái tóc thưa mỏng..."*, *"Bí quyết giữ dáng nhẹ nhàng..."*).
- **Tránh cam kết tuyệt đối & Body Shaming**: Loại bỏ *"100% hiệu quả"*, *"cam kết khỏi hẳn"*, *"trị dứt điểm"*, *"béo xấu"*, *"da đen sạm"*. Thay bằng *"hỗ trợ cải thiện"*, *"trải nghiệm thực tế từ khách hàng"*, *"bảo hành đổi trả theo chính sách"*.
- **Đồng bộ Pixel / CAPI**: Chiến dịch chuyển đổi cần gắn đúng sự kiện (`ViewContent`, `AddToCart`, `Lead`, `Purchase`) và khớp thông điệp giữa mẫu quảng cáo với trang đích (Landing Page) để tránh bị đánh giá trải nghiệm kém.
- **Lựa chọn Framework theo từng tầng phễu**:
  - *TOFU (Khách lạnh)*: Dùng **PAS** hoặc **Storytelling** để giáo dục nhu cầu và giữ chân người xem.
  - *MOFU (Khách cân nhắc)*: Dùng **BAB** kèm bằng chứng xã hội (feedback, số lượng bán, chứng nhận).
  - *BOFU (Remarketing)*: Dùng **Offer-First** tập trung vào ưu đãi giới hạn thời gian, freeship, quà tặng để chốt chuyển đổi nhanh.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Xác định tầng phễu & góc tiếp cận (Angle)**:
   - Xác định khách hàng đang ở trạng thái lạnh (chưa biết thương hiệu), ấm (đã tương tác) hay nóng (remarketing).
   - Chọn 2-3 framework phù hợp nhất (ví dụ: `PAS` cho khách đang gặp vấn đề, `Offer-First` cho remarketing/săn sale, `Storytelling` cho sản phẩm giá trị cao).
2. **Thiết kế Hook 3 dòng đầu (Above the Fold)**:
   - Viết 3 dòng đầu tiên dưới ~125 ký tự tổng cộng sao cho hiển thị trọn vẹn trước nút *"Xem thêm"* trên mobile.
   - Đánh thẳng vào lợi ích, câu hỏi gợi tò mò hoặc con số cụ thể mà không vi phạm chính sách *"Bạn có đang..."* nhắm trực tiếp đặc điểm cá nhân.
3. **Phát triển thân bài, CTA & Headline**:
   - Thân bài dùng bullet ngắn (icon tiết chế), nêu rõ giá trị + cơ chế giải quyết + bảo chứng (feedback, cam kết đổi trả hợp lệ).
   - Viết `Headline` (tối đa 40 ký tự hiển thị đẹp) và `Description` (tối đa 30 ký tự) đồng bộ với nút CTA (`Nhắn tin`, `Tìm hiểu thêm`, `Mua ngay`).
4. **Lập Creative Brief đa tỷ lệ**:
   - Mô tả chi tiết layout ảnh (`1:1`, `4:5`) hoặc kịch bản video 3 giây đầu (`9:16`): text overlay, góc quay, màu sắc nổi bật trên nền trắng/tối của Facebook.
5. **Kiểm duyệt Facebook Ad Policy**:
   - Quét và thay thế các từ ngữ rủi ro: *"cam kết 100%"*, *"trị dứt điểm"*, *"béo phì/xấu xí"* (body shaming), *"bạn bị..."* (personal attributes), hoặc hình ảnh before-after phản cảm.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

```markdown
### 1. Chiến lược & Phễu (Funnel & Policy Note)
- **Tầng phễu & Sự kiện CAPI/Pixel:** [VD: MOFU - Tối ưu Lead / Message]
- **Lưu ý chính sách ngành hàng:** [Cảnh báo từ khóa cần tránh]

### 2. Mẫu quảng cáo A/B Testing (Copy-ready)
#### Mẫu 1 - Framework [Tên Framework]
- **3 dòng đầu (Hook):**
  > [Dòng 1-3 trước nút Xem thêm]
- **Thân bài & CTA:**
  > [Nội dung chi tiết]
- **Headline:** `[<= 40 ký tự]` | **Description:** `[<= 30 ký tự]` | **CTA Button:** `[Gửi tin nhắn / Mua ngay]`

*(Lặp lại cho Mẫu 2 với framework khác)*

### 3. Creative Brief (1:1 / 4:5 / 9:16)
- **Visual/Video Hook (0-3s):** [Mô tả hình ảnh/cảnh quay]
- **Text trên ảnh/video:** [Ngắn gọn < 20% diện tích, không che vùng UI]
- **Tỷ lệ đề xuất:** `1:1` (Carousel/Square), `4:5` (Newsfeed) & `9:16` (Reels/Stories)
- **Gợi ý Target & CAPI:** [Nhóm đối tượng rộng/sở thích + sự kiện theo dõi]
```

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] 3 dòng đầu tiên đủ hấp dẫn và không bị cắt cụt ý trước nút *"Xem thêm"* trên giao diện mobile.
- [ ] Có ít nhất 2 biến thể (variants) dùng framework khác nhau để chạy A/B test.
- [ ] Không chứa từ ngữ vi phạm Meta Ad Policy (cam kết tuyệt đối 100%, khẳng định đặc điểm cá nhân tiêu cực, body shaming, chữa bệnh dứt điểm).
- [ ] Headline ngắn gọn, rõ ràng, không lặp lại y hệt câu đầu của Primary Text.
- [ ] Creative Brief nêu rõ thông điệp hình ảnh và tỷ lệ khung hình (`1:1`, `4:5`, `9:16`) khớp với vị trí hiển thị.
- [ ] Kiểm tra lại mức độ phù hợp với tệp đối tượng (Lookalike, Retargeting, Broad) và tránh lặp từ khóa nhạy cảm trong phần text trên ảnh/video.
- [ ] Đảm bảo CTA trên bài viết đồng bộ với nút hành động thiết lập trong Trình quản lý quảng cáo (Ads Manager) và trang đích.
- [ ] Tham chiếu các mẫu copy và ví dụ thực tế tại [references/templates.md](./references/templates.md).

### Tham chiếu nhanh tỷ lệ hiển thị Meta Ads
- `1:1` (1080x1080 px): Phù hợp bài Carousel và vị trí Feed đa nền tảng.
- `4:5` (1080x1350 px): Tối ưu diện tích chiếm dụng màn hình Newsfeed mobile.
- `9:16` (1080x1920 px): Bắt buộc cho Reels & Stories; chừa vùng an toàn 14% trên và 20% dưới.
