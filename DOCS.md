# TÀI LIỆU KỸ THUẬT DỰ ÁN VĨNH KHÁNH TOURISM

Tài liệu này cung cấp các sơ đồ kiến trúc và hướng dẫn cài đặt chi tiết để phục vụ báo cáo và demo dự án.

---

## 1. SƠ ĐỒ HỆ THỐNG (ARCHITECTURAL DIAGRAMS)

### A. Sơ đồ Use Case (Use Case Diagram)
**Các tác nhân (Actors):**
1. **Khách du lịch (Tourist/Guest):** Quét mã QR, nghe thuyết minh đa ngôn ngữ, Chat AI, xem bản đồ, đánh giá quán ăn.
2. **Chủ quán (Owner):** Quản lý thông tin quán, xem đánh giá, tạo thuyết minh audio riêng cho quán.
3. **Quản trị viên (Admin):** Quản lý toàn bộ hệ thống, theo dõi số lượng người dùng thực tế (Live Users).

**Các Use Case chính:**
- **Thuyết minh đa ngôn ngữ:** Hệ thống tự xác định vị trí/QR để phát âm thanh.
- **AI Concierge:** Trả lời câu hỏi về lịch sử, món ăn.
- **Theo dõi thực tế:** Hiển thị số người đang truy cập qua Socket.io.

### B. Sơ đồ Thực thể liên kết (ERD - Conceptual)
Dữ liệu được quản lý chủ yếu qua các Interface trong `types.ts`:

1. **POI (Point of Interest):**
   - `id`: Định danh duy nhất.
   - `latitude/longitude`: Vị trí địa lý.
   - `content`: Chứa thông tin đa ngôn ngữ (Tên, mô tả, transcript).
   - `audioUrls`: Lưu trữ link file âm thanh đã tạo cho từng ngôn ngữ.
   - `ownerId`: Liên kết với tài khoản chủ quán.

2. **Tour:**
   - `id`, `name`, `poiIds` (Danh sách các POI thuộc tour).

3. **ActiveUser (Real-time):**
   - `socketId`: Định danh kết nối.
   - `username`, `role`: Thông tin định danh khi tham gia hệ thống.

### C. Sơ đồ tuần tự: Luồng xử lý âm thanh (Sequence Diagram)
1. **User:** Nhấn nút "Phát" hoặc đi vào vùng POI.
2. **App.tsx:** Gọi `generateAudio()` từ `voiceService.ts`.
3. **VoiceService:** 
   - Thử gọi **ElevenLabs API** (Ưu tiên chất lượng).
   - Nếu lỗi/Hết hạn mức -> Thử gọi **Google TTS Proxy** (Fallback 1).
4. **Server.ts (Proxy):** Nhận request từ App, fetch dữ liệu từ Google/ElevenLabs và trả về Buffer âm thanh.
5. **App.tsx:** Nếu Server trả về lỗi -> Sử dụng **Web Speech API** trên trình duyệt (Fallback 2).
6. **User:** Nghe thấy tiếng thuyết minh.

---

## 2. HƯỚNG DẪN CÀI ĐẶT LOCAL (LOCAL SETUP GUIDE)

Để chạy ứng dụng trên máy tính cá nhân phục vụ demo, hãy thực hiện các bước sau:

### Bước 1: Chuẩn bị môi trường
1. Cài đặt **Node.js** (Phiên bản 18 trở lên) từ [nodejs.org](https://nodejs.org/).
2. Tải mã nguồn của dự án về máy.

### Bước 2: Cài đặt Dependencies
Mở Terminal (cmd hoặc powershell) tại thư mục dự án và chạy:
```bash
npm install
```

### Bước 3: Cấu hình biến môi trường (.env)
Tạo một file `.env` tại thư mục gốc và nhập các API Key của bạn:
```env
GEMINI_API_KEY=your_gemini_key
OPENAI_API_KEY=your_openai_key
ELEVENLABS_API_KEY=your_elevenlabs_key
```

### Bước 4: Chạy ứng dụng
Chạy lệnh sau để khởi động cả Server và Frontend:
```bash
npm run dev
```

### Bước 5: Truy cập và Demo
1. Mở trình duyệt và truy cập: `http://localhost:3000`
2. **Để demo tính năng Real-time:** Mở 2 tab trình duyệt khác nhau (hoặc 1 tab Chrome, 1 tab Safari). Bạn sẽ thấy số lượng "Live Users" tăng lên 2.
3. **Để demo QR Code:** Sử dụng điện thoại quét mã QR (Nếu máy tính và điện thoại cùng mạng Wifi, truy cập theo địa chỉ IP của máy tính, ví dụ: `http://192.168.1.5:3000`).

---

## 3. GIẢI THÍCH CÔNG NGHỆ (CHO THẦY CÔ)
- **Frontend:** React + TypeScript (Tối ưu hiệu năng và quản lý lỗi tuyệt đối).
- **Backend:** Node.js (Express) + Socket.io (Để xử lý dữ liệu thời gian thực).
- **AI/Cloud:** 
  - **Gemini Pro:** Xử lý trí tuệ nhân tạo (Chatbot).
  - **ElevenLabs:** Chuyển đổi văn bản thành giọng nói chất lượng cao.
  - **Google Cloud:** Proxy trung gian để tránh lỗi CORS và bảo mật API Key.
