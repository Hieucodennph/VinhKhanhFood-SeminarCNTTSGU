# TỔNG HỢP TOÀN BỘ LƯỢC ĐỒ KỸ THUẬT (COMPLETE SYSTEM DIAGRAMS)
## Dự án: Vinh Khanh Food Street - Virtual Tour Guide

Tài liệu này tổng hợp và bổ sung toàn bộ các lược đồ cần thiết cho một đồ án công nghệ thông tin chuyên nghiệp.

---

### 1. Lược đồ Use Case (Use Case Diagram)
Xác định các tác nhân và chức năng của hệ thống.

```mermaid
usecaseDiagram
    actor "Khách du lịch" as User
    actor "Quản trị viên" as Admin
    
    package "Hệ thống Virtual Tour Guide" {
        usecase "Xem bản đồ & Vị trí" as UC1
        usecase "Nghe thuyết minh đa ngôn ngữ" as UC2
        usecase "Tự động phát theo GPS" as UC3
        usecase "Chọn ngôn ngữ (Anh, Nhật, Hàn...)" as UC4
        usecase "Quản lý dữ liệu POIs" as UC5
        usecase "Cấu hình nội dung AI" as UC6
        usecase "Tạo trước âm thanh (Pre-gen)" as UC7
        usecase "Mô phỏng quét mã QR" as UC8
    }
    
    User --> UC1
    User --> UC2
    User --> UC3
    User --> UC4
    User --> UC8
    
    Admin --> UC5
    Admin --> UC6
    Admin --> UC7
    Admin --> UC8
```

---

### 2. Lược đồ Thực thể Mối quan hệ (ERD - Entity Relationship Diagram)
Mô tả cấu trúc dữ liệu lưu trữ (LocalStorage & State).

```mermaid
erDiagram
    POI ||--o{ CONTENT : "has"
    POI ||--o{ AUDIO_CACHE : "stores"
    TOUR ||--o{ POI : "contains"
    
    POI {
        string id PK
        string name
        float lat
        float lng
        string category
        string image
    }
    
    CONTENT {
        string lang_code PK
        string poi_id FK
        string description
        string transcript
    }
    
    AUDIO_CACHE {
        string poi_id PK
        string lang_code PK
        string audio_data_url
        datetime updated_at
    }
```

---

### 3. Lược đồ Luồng Dữ liệu (DFD - Data Flow Diagram)
Mô tả cách dữ liệu di chuyển qua các tiến trình.

```mermaid
graph TD
    subgraph "External Entities"
        U[Người dùng]
        G[Gemini AI API]
    end

    subgraph "Processes"
        P1[Xử lý Vị trí & Khoảng cách]
        P2[Dịch thuật & Chuyển văn bản thành giọng nói]
        P3[Quản lý Trình phát nhạc]
    end

    subgraph "Data Stores"
        D1[(Danh sách POIs)]
        D2[(Bộ nhớ đệm Audio)]
    end

    U -- "Tọa độ GPS" --> P1
    D1 -- "Thông tin quán" --> P1
    P1 -- "POI gần nhất" --> P2
    P2 <--> G
    P2 -- "Lưu/Lấy Audio" --> D2
    D2 -- "Dữ liệu âm thanh" --> P3
    P3 -- "Phát thuyết minh" --> U
```

---

### 4. Lược đồ Hoạt động (Activity Diagram)
Quy trình logic khi người dùng tương tác với bản đồ.

```mermaid
activityDiagram
|Người dùng|
start
:Mở ứng dụng;
if (Quét QR code?) then (Có)
  :Hiển thị chi tiết quán ăn;
else (Không)
  :Hiển thị bản đồ tổng quát;
endif
|Hệ thống|
repeat
  :Cập nhật vị trí GPS;
  :Tính khoảng cách đến các quán;
  if (Khoảng cách < 50m?) then (Đúng)
    if (Chưa phát quán này?) then (Đúng)
      :Tự động phát thuyết minh;
    endif
  endif
backward: Đợi;
repeat while (Đang sử dụng)
stop
```

---

### 5. Lược đồ Trình tự (Sequence Diagram) - Tính năng AI Audio
Mô tả sự tương tác theo thời gian giữa các thành phần khi phát âm thanh.

```mermaid
sequenceDiagram
    participant U as User Interface
    participant S as Voice Service
    participant C as Local Cache
    participant G as Gemini AI

    U->>S: Yêu cầu phát âm thanh (POI, Lang)
    S->>C: Kiểm tra âm thanh đã lưu?
    
    alt Có trong Cache
        C-->>S: Trả về Audio URL
        S-->>U: Phát âm thanh ngay lập tức
    else Không có trong Cache
        S->>G: Gửi Transcript (Gemini TTS)
        G-->>S: Trả về Audio Data (Base64)
        S->>C: Lưu vào Cache
        S-->>U: Phát âm thanh AI
    end
    
    Note over S,G: Nếu API lỗi, tự động dùng Browser TTS
```

---

### 6. Lược đồ Lớp (Class Diagram)
Cấu trúc các thành phần React và Service trong mã nguồn.

```mermaid
classDiagram
    class App {
        +pois: POI[]
        +activePoi: POI
        +handlePlayAudio()
        +updateLocation()
    }
    class AudioPlayer {
        +url: string
        +playing: boolean
        +togglePlay()
        +stop()
    }
    class VoiceService {
        +generateAudio(text, lang)
        +pcmToWav(base64)
    }
    class MapView {
        +center: Coords
        +markers: POI[]
        +onMarkerClick()
    }

    App --> AudioPlayer : điều khiển
    App --> MapView : hiển thị
    App --> VoiceService : yêu cầu AI
```

---

### 7. Lược đồ Trạng thái (State Diagram)
Các trạng thái của ứng dụng khi xử lý âm thanh.

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Generating: Nhấn nút Nghe
    Generating --> Playing: AI tạo xong
    Generating --> Fallback: API lỗi
    Fallback --> Playing: Dùng giọng trình duyệt
    Playing --> Paused: Tạm dừng
    Paused --> Playing: Tiếp tục
    Playing --> [*]: Đóng trình phát
```

---

### 8. Lược đồ Triển khai (Deployment Diagram)
Mô tả môi trường vận hành của ứng dụng.

```mermaid
deploymentDiagram
    node "Thiết bị di động (User Device)" {
        artifact "Web Browser (Chrome/Safari)" {
            component "React Application"
            component "LocalStorage (Cache)"
        }
    }
    
    node "Google Cloud Platform" {
        component "Cloud Run (Hosting)"
    }

    node "AI Infrastructure" {
        component "Gemini API Gateway"
    }

    "Web Browser" -- HTTP/HTTPS : "Truy cập App"
    "React Application" -- API Key : "Yêu cầu AI"
    "React Application" -- Geolocation : "Lấy vị trí"
```
