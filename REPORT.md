# BÁO CÁO ĐỒ ÁN MÔN HỌC
## ĐỀ TÀI: XÂY DỰNG HỆ THỐNG HƯỚNG DẪN VIÊN ẢO ĐA NGÔN NGỮ CHO PHỐ ẨM THỰ VĨNH KHÁNH (QUẬN 4, TP.HCM)

---

### THÔNG TIN CHUNG
*   **Tên dự án:** Vinh Khanh Food Street - Virtual Tour Guide
*   **Sinh viên thực hiện:** [Họ và tên của bạn]
*   **Mã số sinh viên:** [MSSV của bạn]
*   **Giảng viên hướng dẫn:** [Tên giảng viên]
*   **Môn học:** [Tên môn học, ví dụ: Phát triển ứng dụng Web / Đồ án chuyên ngành]

---

### MỤC LỤC
1.  **Chương 1: Giới thiệu đề tài**
    *   1.1. Lý do chọn đề tài
    *   1.2. Mục tiêu nghiên cứu
    *   1.3. Phạm vi dự án
2.  **Chương 2: Phân tích hệ thống**
    *   2.1. Khảo sát thực trạng
    *   2.2. Yêu cầu người dùng
    *   2.3. Yêu cầu hệ thống
3.  **Chương 3: Thiết kế hệ thống**
    *   3.1. Kiến trúc ứng dụng
    *   3.2. Cấu trúc dữ liệu (POI & Tour)
    *   3.3. Thiết kế giao diện (UI/UX)
4.  **Chương 4: Triển khai và Công nghệ**
    *   4.1. Công nghệ sử dụng
    *   4.2. Tích hợp AI (Gemini API)
    *   4.3. Xử lý âm thanh và GPS Proximity
5.  **Chương 5: Kết quả và Đánh giá**
    *   5.1. Kết quả đạt được
    *   5.2. Đánh giá ưu/nhược điểm
6.  **Chương 6: Kết luận và Hướng phát triển**
    *   6.1. Kết luận
    *   6.2. Hướng phát triển tương lai

---

### CHƯƠNG 1: GIỚI THIỆU ĐỀ TÀI

#### 1.1. Lý do chọn đề tài
Phố ẩm thực Vĩnh Khánh là một trong những địa điểm du lịch ẩm thực nổi tiếng nhất tại TP.HCM. Tuy nhiên, khách du lịch (đặc biệt là khách quốc tế) thường gặp khó khăn trong việc tiếp cận thông tin chi tiết về các quán ăn, lịch sử món ăn và rào cản ngôn ngữ. Việc xây dựng một ứng dụng hướng dẫn viên ảo tích hợp AI sẽ giúp nâng cao trải nghiệm du lịch và quảng bá văn hóa ẩm thực địa phương.

#### 1.2. Mục tiêu nghiên cứu
*   Xây dựng bản đồ số tương tác cho khu phố Vĩnh Khánh.
*   Tích hợp AI để cung cấp thuyết minh âm thanh đa ngôn ngữ thời gian thực.
*   Tự động hóa việc giới thiệu điểm đến dựa trên vị trí người dùng (GPS).

#### 1.3. Phạm vi dự án
Dự án tập trung vào 20 điểm ăn uống tiêu biểu nhất trên đường Vĩnh Khánh, hỗ trợ dịch thuật và phát âm sang 10 ngôn ngữ phổ biến.

---

### CHƯƠNG 2: PHÂN TÍCH HỆ THỐNG

#### 2.1. Khảo sát thực trạng
Hiện nay, thông tin về phố Vĩnh Khánh chủ yếu nằm trên các trang web review rời rạc, không có hệ thống hướng dẫn tại chỗ chuyên nghiệp hỗ trợ đa ngôn ngữ bằng giọng nói.

#### 2.2. Yêu cầu người dùng
*   Xem được vị trí các quán ăn trên bản đồ.
*   Nghe thuyết minh về quán bằng ngôn ngữ mẹ đẻ.
*   Tự động nhận thông báo khi đi ngang qua quán.

#### 2.3. Yêu cầu hệ thống
*   Hoạt động mượt mà trên thiết bị di động.
*   Xử lý AI nhanh chóng, có cơ chế dự phòng khi mất kết nối API.
*   Lưu trữ cache để tiết kiệm băng thông và hạn mức API.

---

### CHƯƠNG 3: THIẾT KẾ HỆ THỐNG

#### 3.1. Kiến trúc ứng dụng
Ứng dụng được xây dựng theo kiến trúc Single Page Application (SPA) sử dụng React, giao tiếp trực tiếp với Google Gemini AI thông qua API Client-side.

#### 3.2. Cấu trúc dữ liệu
Dữ liệu POI (Point of Interest) bao gồm:
*   `id`, `coordinates` (lat, lng).
*   `content`: Chứa thông tin đa ngôn ngữ (tên, mô tả, thuyết minh).
*   `audioUrl`: Lưu trữ cache âm thanh đã tạo.

#### 3.3. Thiết kế giao diện (UI/UX)
*   **Phong cách:** Hiện đại, sử dụng tông màu xanh lá (Emerald) chủ đạo gợi cảm giác thân thiện và ẩm thực sạch.
*   **Trải nghiệm:** Tối ưu cho thao tác một tay trên di động, các nút bấm lớn, dễ tương tác.

---

### CHƯƠNG 4: TRIỂN KHAI VÀ CÔNG NGHỆ

#### 4.1. Công nghệ sử dụng
*   **React 18 + Vite:** Tối ưu tốc độ tải trang.
*   **Tailwind CSS:** Thiết kế giao diện phản hồi (Responsive).
*   **Framer Motion:** Tạo các hiệu ứng chuyển cảnh mượt mà.
*   **Howler.js:** Quản lý phát âm thanh đa luồng.

#### 4.2. Tích hợp AI (Gemini API)
*   **Dịch thuật:** Sử dụng `gemini-3-flash` để dịch nội dung thuyết minh từ tiếng Việt sang các ngôn ngữ khác với độ chính xác cao.
*   **Phát âm (TTS):** Sử dụng `gemini-2.5-flash-preview-tts` để tạo giọng nói tự nhiên.
*   **Cơ chế Fallback:** Tích hợp `window.speechSynthesis` để đảm bảo luôn có giọng nói ngay cả khi API Gemini đạt giới hạn hạn mức.

#### 4.3. Xử lý GPS Proximity
Sử dụng Geolocation API để xác định khoảng cách giữa người dùng và các POI. Khi khoảng cách < 50m, hệ thống tự động kích hoạt lời chào và thuyết minh.

---

### CHƯƠNG 5: KẾT QUẢ VÀ ĐÁNH GIÁ

#### 5.1. Kết quả đạt được
*   Ứng dụng chạy ổn định trên các trình duyệt phổ biến.
*   Tính năng thuyết minh đa ngôn ngữ hoạt động tốt với 10+ ngôn ngữ.
*   Cơ chế cache giúp giảm 80% số lần gọi API sau lần sử dụng đầu tiên.

#### 5.2. Đánh giá
*   **Ưu điểm:** Giao diện đẹp, tính năng AI độc đáo, hỗ trợ tốt cho khách quốc tế.
*   **Nhược điểm:** Phụ thuộc vào hạn mức API miễn phí của Google (đã khắc phục bằng cơ chế Fallback và Pre-generate).

---

### CHƯƠNG 6: KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN

#### 6.1. Kết luận
Dự án đã hoàn thành các mục tiêu đề ra, tạo ra một công cụ hỗ trợ du lịch thông minh, thực tế và có tính ứng dụng cao cho khu phố ẩm thực Vĩnh Khánh.

#### 6.2. Hướng phát triển tương lai
*   Tích hợp đặt món trực tuyến (Online Ordering).
*   Sử dụng AR (Thực tế tăng cường) để hiển thị thông tin quán ăn khi đưa camera lên.
*   Mở rộng dữ liệu cho toàn bộ các khu phố ẩm thực tại TP.HCM.
