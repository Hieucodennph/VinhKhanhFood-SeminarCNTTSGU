# SƠ ĐỒ HỆ THỐNG - VINH KHANH VIRTUAL TOUR GUIDE

Tài liệu này mô tả các sơ đồ kỹ thuật của dự án, giúp hiểu rõ luồng xử lý và kiến trúc lập trình.

---

### 1. Sơ đồ Kiến trúc Tổng quát (System Architecture)
Mô tả sự tương tác giữa các thành phần Frontend, AI Services và Lưu trữ.

```mermaid
graph TD
    subgraph "Client Browser"
        UI[React UI Components]
        State[React State Management]
        Cache[(LocalStorage - POIs & Audio)]
        GPS[Geolocation API]
        Audio[Howler.js / SpeechSynthesis]
    end

    subgraph "External Services"
        Gemini[Google Gemini AI API]
        Maps[OpenStreetMap / Leaflet]
    end

    UI --> State
    State --> Cache
    GPS --> State
    State --> Audio
    
    State <--> Gemini
    UI <--> Maps
```

---

### 2. Sơ đồ Luồng Xử lý Âm thanh (Audio Generation Flow)
Mô tả logic thông minh: Kiểm tra Cache -> Gọi Gemini API -> Thử lại (Retry) -> Dự phòng (Fallback).

```mermaid
flowchart TD
    A[Yêu cầu phát âm thanh] --> B{Đã có trong POI/Cache?}
    B -- Có --> C[Phát âm thanh từ Cache]
    B -- Không --> D[Hiển thị trạng thái Loading]
    
    D --> E[Gọi Gemini 2.5 Flash TTS]
    E --> F{Thành công?}
    
    F -- Có --> G[Lưu vào Cache & Phát]
    F -- Không --> H{Lỗi 429 - Quá tải?}
    
    H -- Có --> I[Đợi & Thử lại - Max 5 lần]
    I --> E
    
    H -- Không/Hết lượt --> J[Kích hoạt Browser Fallback]
    J --> K[Sử dụng SpeechSynthesis]
    K --> L[Phát giọng nói trình duyệt]
```

---

### 3. Sơ đồ Luồng Người dùng (User Journey)
Quy trình từ khi mở ứng dụng đến khi nghe thuyết minh tự động.

```mermaid
sequenceDiagram
    participant U as Người dùng
    participant M as Bản đồ (Map)
    participant G as GPS Service
    participant A as Audio Engine

    U->>M: Mở ứng dụng / Quét QR
    G->>M: Cập nhật vị trí thực tế
    M->>G: Tính khoảng cách đến các POI
    
    rect rgb(0, 200, 123, 0.1)
        Note over G,A: Khi khoảng cách < 50m
        G->>A: Kích hoạt Auto-play
        A->>U: Phát lời chào & Thuyết minh quán
    end

    U->>M: Chọn thủ công một quán ăn
    M->>A: Yêu cầu thuyết minh (Đa ngôn ngữ)
    A->>U: Phát âm thanh AI
```

---

### 4. Sơ đồ Cấu trúc Dữ liệu (Data Model)
Mô tả các thực thể chính trong mã nguồn.

```mermaid
classDiagram
    class POI {
        +string id
        +string name
        +Coordinates coords
        +string image
        +string category
        +string audioUrl
        +ContentMap content
    }

    class Content {
        +string name
        +string description
        +string transcript
    }

    class Tour {
        +string id
        +string name
        +string description
        +string[] poiIds
        +number duration
    }

    POI "1" *-- "many" Content : chứa thông tin đa ngôn ngữ
    Tour "1" o-- "many" POI : bao gồm các điểm dừng
```

---

### 5. Sơ đồ Logic GPS Proximity
Cách hệ thống xác định khi nào cần phát thuyết minh tự động.

```mermaid
flowchart LR
    Start([Bắt đầu]) --> GetPos[Lấy vị trí User]
    GetPos --> Loop[Duyệt danh sách POIs]
    Loop --> Calc[Tính khoảng cách D]
    Calc --> Check{D < 50 mét?}
    
    Check -- Đúng --> Auto[Kích hoạt Auto-play]
    Check -- Sai --> Next[Chuyển POI tiếp theo]
    
    Auto --> Stop([Kết thúc])
    Next --> Loop
```
