# Product Requirements Document (PRD)
## Dự án: Hướng Dẫn Viên Ảo Phố Ẩm Thực Vĩnh Khánh (Vinh Khanh Food Street - Virtual Tour Guide)

---

### 1. Tổng Quan Dự Án (Project Overview)
**Tên dự án:** Vinh Khanh Food Street - Virtual Tour Guide
**Mục tiêu:** Xây dựng một ứng dụng web thông minh hỗ trợ khách du lịch (trong và ngoài nước) khám phá phố ẩm thực Vĩnh Khánh (Quận 4, TP.HCM) thông qua bản đồ tương tác, thuyết minh âm thanh đa ngôn ngữ và gợi ý lộ trình dựa trên AI.

### 2. Vấn Đề & Giải Pháp (Problem & Solution)
*   **Vấn đề:** 
    *   Khách du lịch gặp khó khăn trong việc tìm kiếm các quán ăn uy tín tại Vĩnh Khánh.
    *   Rào cản ngôn ngữ khiến khách quốc tế không hiểu được câu chuyện, lịch sử và đặc trưng của từng món ăn.
    *   Thiếu thông tin thuyết minh tự động tại chỗ.
*   **Giải pháp:** 
    *   Cung cấp bản đồ số với 20+ điểm ăn uống nổi tiếng.
    *   Sử dụng AI (Gemini) để dịch thuật và phát âm thuyết minh bằng nhiều ngôn ngữ (Anh, Nhật, Hàn, Trung...).
    *   Tự động phát thuyết minh khi khách đến gần quán (GPS Proximity).

### 3. Đối Tượng Người Dùng (Target Audience)
*   **Khách du lịch tự túc:** Muốn khám phá ẩm thực đường phố mà không cần hướng dẫn viên đi kèm.
*   **Khách quốc tế:** Cần thông tin bằng ngôn ngữ mẹ đẻ.
*   **Người địa phương:** Muốn tìm kiếm các quán ăn mới và xem các tour ẩm thực gợi ý.

### 4. Các Tính Năng Chính (Key Features)

#### 4.1. Bản Đồ Tương Tác (Interactive Map)
*   Hiển thị vị trí các quán ăn (POI) trên nền bản đồ số.
*   Phân loại quán ăn (Ốc, Hải sản, Món nướng, Món nước...).
*   Hiển thị thông tin chi tiết: Tên quán, mô tả, hình ảnh, thực đơn.

#### 4.2. Thuyết Minh Âm Thanh Đa Ngôn Ngữ (AI Audio Guide)
*   Tự động dịch nội dung thuyết minh sang 10+ ngôn ngữ.
*   Phát âm thanh chất lượng cao bằng công nghệ Gemini TTS.
*   Hỗ trợ chế độ "Fallback" (Giọng nói trình duyệt) khi API quá tải để đảm bảo trải nghiệm không gián đoạn.

#### 4.3. Tự Động Phát Theo Vị Trí (GPS Proximity Auto-play)
*   Mô phỏng/Thực tế vị trí người dùng trên bản đồ.
*   Tự động phát lời chào và thuyết minh khi người dùng đi vào vùng lân cận của quán (bán kính 50m).

#### 4.4. Quản Lý Thuyết Minh (Voice Management - Admin)
*   Cho phép Admin tùy chỉnh nội dung thuyết minh cho từng quán.
*   Tính năng "Pre-generate All Audio": Tạo sẵn toàn bộ âm thanh để dùng offline/demo mượt mà.
*   Kiểm tra quy trình quét QR (QR Scan Simulation).

#### 4.5. Gợi Ý Lộ Trình & Tour (Route Planning)
*   Cung cấp các tour ẩm thực có sẵn (Tour Hải Sản, Tour Ăn Vặt...).
*   Tính toán khoảng cách và thời gian di chuyển giữa các điểm.

### 5. Công Nghệ Sử Dụng (Technical Stack)
*   **Frontend:** React 18, Vite, Tailwind CSS (Styling), Framer Motion (Animation).
*   **Icon:** Lucide React.
*   **AI Engine:** Google Gemini API (Flash 3.0 cho dịch thuật, 2.5 cho TTS).
*   **Audio Library:** Howler.js (Xử lý âm thanh).
*   **Storage:** LocalStorage (Lưu trữ cache POI và Audio để dùng offline).

### 6. Trải Nghiệm Người Dùng (User Experience)
1.  **Người dùng quét mã QR** tại quán hoặc truy cập link ứng dụng.
2.  **Bản đồ hiện ra**, xác định vị trí hiện tại.
3.  **Hệ thống tự động chào mừng** và phát thuyết minh về quán gần nhất.
4.  **Người dùng chọn ngôn ngữ** mong muốn, AI sẽ dịch và phát ngay lập tức.
5.  **Khám phá theo lộ trình** gợi ý để thưởng thức trọn vẹn khu phố.

### 7. Kế Hoạch Phát Triển (Roadmap)
*   **Giai đoạn 1:** Hoàn thiện bản demo với 20 POI và AI Audio (Hiện tại).
*   **Giai đoạn 2:** Tích hợp đánh giá (Review) và đặt bàn trực tuyến.
*   **Giai đoạn 3:** Hỗ trợ thực tế ảo tăng cường (AR) để chỉ đường trực tiếp trên camera.

### 8. Chỉ Số Thành Công (Success Metrics)
*   Tốc độ phản hồi của AI Audio < 3 giây.
*   Tỷ lệ lỗi giải mã âm thanh = 0%.
*   Khả năng hoạt động ổn định ngay cả khi API Gemini đạt giới hạn (nhờ cơ chế Fallback).
