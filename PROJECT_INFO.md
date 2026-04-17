# Dự án: Bước Chân Sỏi Đá (Vĩnh Khánh Smart Tourism)

## 1. Mô tả dự án
Dự án **"Bước Chân Sỏi Đá"** là một ứng dụng WebApp hỗ trợ du lịch thông minh tại phố ẩm thực Vĩnh Khánh. Ứng dụng cung cấp trải nghiệm thuyết minh tự động (Audio Guide) dựa trên vị trí GPS của người dùng hoặc quét mã QR tại các quán ăn.

### Tính năng chính:
- **Thuyết minh tự động (GPS Audio):** Tự động phát âm thanh giới thiệu khi người dùng đến gần một địa điểm (POI).
- **Đa ngôn ngữ:** Hỗ trợ nhiều ngôn ngữ (Việt, Anh, Nhật, Hàn, Trung, Pháp) với khả năng dịch thuật và tạo giọng nói tự động bằng AI (Gemini API).
- **Bản đồ tương tác:** Hiển thị vị trí người dùng và các điểm ăn uống trên bản đồ thời gian thực.
- **Lộ trình thông minh:** Gợi ý các tuyến đường tham quan tối ưu dựa trên sở thích.
- **Quản lý Admin/Owner:** Cho phép quản trị viên và chủ quán quản lý thông tin địa điểm, thực đơn và âm thanh thuyết minh.
- **ChatBot AI:** Hỗ trợ giải đáp thắc mắc về các món ăn và địa điểm.

---

## 2. Sơ đồ kiến trúc (Architecture Diagram)

```mermaid
graph TD
    User((Người dùng)) --> Frontend[React Frontend - Vite]
    Admin((Quản trị viên)) --> Frontend
    
    subgraph "Frontend (Client Side)"
        Frontend --> Hooks[Custom Hooks: useGPS, useTranslation]
        Frontend --> Components[UI Components: Map, Detail, Player]
        Frontend --> Services[Services: voiceService, geminiService]
    end
    
    subgraph "External Services"
        Services --> GeminiAPI[Gemini AI API - Text & Voice]
        Hooks --> BrowserGPS[Browser Geolocation API]
        Components --> Leaflet[Leaflet Maps]
    end
    
    subgraph "Storage"
        Frontend --> LocalStorage[(Local Storage - Persistence)]
    end
```

---

## 3. Luồng hoạt động chính (User Flow)

### Luồng thuyết minh tự động (GPS Audio Flow):
```mermaid
sequenceDiagram
    participant U as Người dùng
    participant G as GPS Hook
    participant A as App Logic
    participant V as Voice Service
    participant P as Audio Player

    U->>G: Di chuyển trong phố ẩm thực
    G->>A: Cập nhật tọa độ (Lat, Lng)
    A->>A: Tính khoảng cách tới các POI
    alt Khoảng cách < 15m
        A->>V: Yêu cầu tạo/lấy Audio URL
        V-->>A: Trả về Audio URL (AI Generated)
        A->>P: Tự động phát thuyết minh
        P-->>U: Âm thanh giới thiệu quán ăn
    end
```

### Luồng quản lý của Quản trị viên (Admin Sequence Flow):
```mermaid
sequenceDiagram
    participant A as Admin
    participant UI as Admin Dashboard
    participant S as POI/Tour Service
    participant V as Voice Service
    participant DB as LocalStorage

    A->>UI: Đăng nhập hệ thống
    UI->>DB: Kiểm tra quyền Admin
    DB-->>UI: Xác nhận quyền
    A->>UI: Thêm/Sửa địa điểm (POI)
    UI->>DB: Lưu thông tin POI
    A->>UI: Tạo lộ trình (Tour)
    UI->>S: Liên kết các POI vào Tour
    S->>DB: Cập nhật dữ liệu Tour
    A->>UI: Yêu cầu tạo âm thanh hàng loạt
    UI->>V: Gửi nội dung thuyết minh
    V-->>UI: Trả về Audio URLs
    UI->>DB: Lưu Audio URLs vào POI
```

### Luồng quản lý của Chủ quán (Owner Sequence Flow):
```mermaid
sequenceDiagram
    participant O as Chủ quán (Owner)
    participant UI as Owner Dashboard
    participant V as Voice Service
    participant DB as LocalStorage

    O->>UI: Đăng nhập hệ thống
    UI->>DB: Lọc POI theo OwnerId
    DB-->>UI: Hiển thị danh sách quán của tôi
    O->>UI: Cập nhật thực đơn/mô tả
    UI->>DB: Lưu thay đổi
    O->>UI: Yêu cầu dịch & tạo Audio đa ngôn ngữ
    UI->>V: Gửi văn bản (Tiếng Việt)
    V-->>UI: Trả về bản dịch & Audio (EN, JP, KR...)
    UI->>DB: Cập nhật thông tin đa ngôn ngữ cho quán
```

### Luồng quản lý POI (Admin Flow):
```mermaid
flowchart LR
    Start([Bắt đầu]) --> Login{Đăng nhập}
    Login -- Admin --> Dashboard[Xem thống kê tổng quát]
    Login -- Owner --> MyPOIs[Quản lý quán ăn của tôi]
    
    Dashboard --> EditPOI[Thêm/Sửa/Xóa POI]
    EditPOI --> Save[(Lưu LocalStorage)]
    
    MyPOIs --> UpdateMenu[Cập nhật thực đơn/mô tả]
    UpdateMenu --> Save
```

---

## 4. Hướng dẫn tra cứu Code (Search Keywords)
Bạn có thể sử dụng thanh tìm kiếm (Ctrl+F) trong file `App.tsx` để tìm nhanh các đoạn code quan trọng khi trình bày với thầy:

- `[SEARCH: AUTH]` : Logic đăng nhập và phân quyền (Admin/Owner/Guest).
- `[SEARCH: GPS]` : Logic theo dõi vị trí và tính khoảng cách.
- `[SEARCH: AUDIO]` : Logic xử lý phát âm thanh trong App chính.
- `[SEARCH: TTS_SERVICE]` : Logic chuyển đổi văn bản thành giọng nói (Ưu tiên Camb.ai, fallback Gemini/Web Speech).
- `[SEARCH: WHISPER]` : Logic nhận diện giọng nói (Sử dụng Web Speech API miễn phí của trình duyệt).
- `[SEARCH: AUDIO_PLAYER]` : Logic điều khiển trình phát nhạc và fallback (AudioPlayer.tsx).
- `[SEARCH: AI_CHAT]` : Logic ChatBot AI hỗ trợ du khách (ChatBot.tsx).
- `[SEARCH: VOICE_ADMIN]` : Công cụ quản lý âm thanh cho Admin (VoiceManager.tsx).
- `[SEARCH: MAP]` : Cấu hình bản đồ và hiển thị Marker.
- `[SEARCH: UI_LAYOUT]` : Cấu trúc giao diện chính (Header, Sidebar, Main Content).
- `[SEARCH: DATA_PERSISTENCE]` : Cách lưu trữ dữ liệu vào LocalStorage.
- `[SEARCH: I18N]` : Xử lý đa ngôn ngữ và dịch thuật.
