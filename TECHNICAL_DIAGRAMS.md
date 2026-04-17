# TÀI LIỆU SƠ ĐỒ KỸ THUẬT CHI TIẾT (FULL TECHNICAL DIAGRAMS)
## Dự án: Vinh Khanh Food Street - Virtual Tour Guide

Tài liệu này cung cấp toàn bộ các sơ đồ phân tích và thiết kế hệ thống theo yêu cầu đồ án chuyên ngành.

---

### 1. Sơ đồ Thực thể Mối quan hệ (ERD - Entity Relationship Diagram)
Mô tả cấu trúc dữ liệu và mối quan hệ giữa các thực thể trong hệ thống.

```mermaid
erDiagram
    CATEGORY ||--o{ POI : "phân loại"
    POI ||--|{ CONTENT : "chứa thông tin đa ngôn ngữ"
    TOUR ||--o{ POI : "bao gồm nhiều điểm dừng"
    POI ||--o{ AUDIO_CACHE : "lưu trữ âm thanh đã tạo"
    
    POI {
        string id PK
        string category_id FK
        string name
        float latitude
        float longitude
        string image_url
    }
    
    CATEGORY {
        string id PK
        string name
        string icon
    }
    
    CONTENT {
        string id PK
        string poi_id FK
        string language_code
        string description
        string transcript
    }
    
    TOUR {
        string id PK
        string name
        string description
        int estimated_time
    }
    
    AUDIO_CACHE {
        string id PK
        string poi_id FK
        string language_code
        string data_url
        datetime created_at
    }
```

---

### 2. Sơ đồ Luồng Dữ liệu (DFD - Data Flow Diagram)

#### 2.1. DFD Mức 0 (Context Diagram)
Mô tả sự tương tác giữa hệ thống và các tác nhân bên ngoài.

```mermaid
graph LR
    User((Người dùng)) -- "Yêu cầu xem bản đồ, nghe thuyết minh" --> System[Hệ thống Hướng dẫn viên ảo]
    Admin((Quản trị viên)) -- "Cập nhật POI, Quản lý nội dung" --> System
    System -- "Hiển thị bản đồ, Phát âm thanh" --> User
    System -- "Yêu cầu Dịch thuật/TTS" --> Gemini[[Google Gemini AI]]
    Gemini -- "Trả về Văn bản/Âm thanh" --> System
```

#### 2.2. DFD Mức 1
Chi tiết các tiến trình xử lý bên trong hệ thống.

```mermaid
graph TD
    User((Người dùng)) --> P1[Xử lý Vị trí GPS]
    P1 --> D1[(Dữ liệu POIs)]
    P1 --> P2[Kiểm tra Vùng lân cận]
    P2 --> P3[Xử lý Phát âm thanh]
    
    P3 --> D2[(Audio Cache)]
    P3 --> P4[Yêu cầu AI Dịch/TTS]
    P4 --> Gemini[[Gemini API]]
    
    Admin((Quản trị viên)) --> P5[Quản lý POI & Nội dung]
    P5 --> D1
```

---

### 3. Sơ đồ Hoạt động (Activity Diagram)
Mô tả quy trình nghiệp vụ khi người dùng di chuyển và nhận thuyết minh tự động.

```mermaid
activityDiagram
|Người dùng|
start
:Mở ứng dụng;
:Bật định vị GPS;
|Hệ thống|
repeat
  :Cập nhật vị trí hiện tại;
  :Tính khoảng cách đến các quán ăn;
  if (Khoảng cách < 50m?) then (Đúng)
    :Xác định quán ăn gần nhất;
    if (Đã phát thuyết minh quán này chưa?) then (Chưa)
      :Lấy nội dung thuyết minh;
      :Phát âm thanh tự động;
      :Đánh dấu đã phát;
    else (Rồi)
      :Tiếp tục theo dõi;
    endif
  else (Sai)
    :Tiếp tục theo dõi;
  endif
backward: Đợi 5 giây;
repeat while (Ứng dụng đang mở)
stop
```

---

### 4. Sơ đồ Use Case (Use Case Diagram)
Mô tả các chức năng mà người dùng và quản trị viên có thể thực hiện.

```mermaid
usecaseDiagram
    actor "Khách du lịch" as User
    actor "Quản trị viên" as Admin
    
    package "Hệ thống Virtual Tour Guide" {
        usecase "Xem bản đồ tương tác" as UC1
        usecase "Nghe thuyết minh đa ngôn ngữ" as UC2
        usecase "Tự động phát theo vị trí" as UC3
        usecase "Tìm kiếm quán ăn" as UC4
        usecase "Quản lý POIs" as UC5
        usecase "Cấu hình nội dung thuyết minh" as UC6
        usecase "Tạo trước âm thanh (Pre-gen)" as UC7
    }
    
    User --> UC1
    User --> UC2
    User --> UC3
    User --> UC4
    
    Admin --> UC5
    Admin --> UC6
    Admin --> UC7
```

---

### 5. Sơ đồ Trạng thái (State Diagram)
Mô tả các trạng thái của trình phát nhạc (Audio Player).

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Loading: Người dùng chọn quán / Auto-play
    Loading --> Playing: Tải âm thanh thành công
    Loading --> Error: Lỗi API / Mạng
    Playing --> Paused: Nhấn Tạm dừng
    Paused --> Playing: Nhấn Tiếp tục
    Playing --> Stopped: Nhấn Dừng / Kết thúc
    Stopped --> Idle
    Error --> Idle: Đóng thông báo
```

---

### 6. Sơ đồ Khối Chức năng (Functional Block Diagram - BDF)
Mô tả các thành phần cấu thành nên ứng dụng.

```mermaid
graph TD
    subgraph "Giao diện (UI Layer)"
        Map[Bản đồ Leaflet]
        Panel[Bảng thông tin POI]
        Player[Trình phát nhạc]
        AdminUI[Giao diện Quản trị]
    end

    subgraph "Xử lý (Logic Layer)"
        GPS[Xử lý GPS & Khoảng cách]
        AI[Tích hợp Gemini AI]
        Lang[Quản lý Đa ngôn ngữ]
    end

    subgraph "Dữ liệu (Data Layer)"
        Store[LocalStorage Cache]
        Static[Dữ liệu POIs tĩnh]
    end

    Map --> GPS
    Panel --> AI
    AI --> Lang
    Lang --> Store
    Player --> Store
```
