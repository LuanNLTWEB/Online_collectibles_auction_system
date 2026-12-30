# 🏠 Artivo - Nền Tảng Đấu Giá Đồ Sưu Tầm

Dự án đồ án tốt nghiệp xây dựng hệ thống đấu giá thẻ sưu tầm trực tuyến theo mô hình **Monorepo**:

- **`frontend/`**: giao diện ReactJS + TypeScript + Vite.
- **`backend/`**: RESTful API và Socket.IO sử dụng Node.js + TypeScript.
- **`analysis/`**: đặc trưng hành vi, đồ thị và chấm điểm rủi ro.
- **`ai/`**: Ollama local, JSON schema, prompt và evidence checker.

Phạm vi hiện tại chỉ gồm thẻ sưu tầm; không tích hợp tiền thật, ví, escrow, vận chuyển, thẩm định thật/giả hoặc AI huấn luyện mô hình.

---

## 🚀 1. Hướng Dẫn Khởi Chạy (Quick Start)

### Yêu cầu môi trường

- **Node.js**: phiên bản 20+
- **npm**: đi kèm Node.js
- **Docker Desktop**: dùng cho môi trường đầy đủ sau khi backend được thêm
- **PostgreSQL**: cơ sở dữ liệu chính
- **Ollama**: tùy chọn cho AI inference local

### Khởi chạy Frontend

```bash
cd frontend
npm install
npm run dev
```

Mở URL do Vite cung cấp, mặc định thường là:

```text
http://localhost:5173
```

### Kiểm tra Frontend

```bash
cd frontend
npm run lint
npm run build
npm run preview
```

### Khởi chạy Backend

> Backend chưa có trong repository hiện tại.

Khi backend được khởi tạo, quy trình chuẩn là:

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Health check dự kiến:

```text
GET http://localhost:3000/api/health
```

---

## 🤖 2. BỘ QUY TẮC PHÁT TRIỂN DÀNH CHO AI & DEVELOPER

**Important:** Tất cả AI Coding Assistant và Developer tham gia dự án bắt buộc tuân thủ nghiêm ngặt các quy tắc dưới đây.

### RULE 1: Tuân Thủ Tuyệt Đối Ngăn Xếp Công Nghệ (Tech Stack Lock)

#### Backend

Chỉ sử dụng:

- Node.js
- TypeScript
- NestJS hoặc Express.js
- PostgreSQL
- Socket.IO
- Docker / Docker Compose
- JWT, bcrypt hoặc thư viện mã hóa được nhóm chốt thống nhất

Tuyệt đối không:

- Tự đổi sang Java, Python web framework, Go, PHP hoặc cơ sở dữ liệu khác.
- Tự thêm Prisma, Sequelize, TypeORM, MongoDB, Firebase, Supabase hoặc ORM khác.
- Cài package hoặc framework mới mà không có PR và lý do rõ ràng.

#### Frontend

Chỉ sử dụng:

- ReactJS
- TypeScript
- Vite
- CSS hiện có hoặc CSS Modules
- Fetch API hoặc Axios nếu tính năng API yêu cầu sử dụng

Tuyệt đối không:

- Tự thêm Tailwind, Material UI, Ant Design, Bootstrap, Redux, Zustand hoặc thư viện UI/state mới.
- Tự chuyển sang Next.js, Vue, Angular hoặc React Native.

#### Phân tích và AI

Chỉ sử dụng:

- Python NetworkX hoặc TypeScript cho graph khi đã được nhóm chốt.
- Ollama local hoặc provider đã được nhóm thống nhất.
- JSON Schema cho output AI.

Tuyệt đối không:

- Fine-tune, LoRA, GNN tự huấn luyện, model.fit, AutoML, training checkpoint hoặc dataset training cá nhân.
- Gửi PII, API key, mật khẩu, email hoặc secret tới provider cloud.

---

### RULE 2: Kiểm Soát Phạm Vi (Strict Scope)

- Chỉ thực hiện use case đã được request.
- Không tự thêm màn hình, API, route, logic hoặc package ngoài phạm vi.
- P0 là bắt buộc; P1 chỉ làm sau khi P0 đã ổn định.
- Không đưa lại các nghiệp vụ đã loại bỏ:
  - thẩm định thật/giả;
  - chứng nhận nguồn gốc;
  - AI định giá;
  - ví/escrow;
  - KYC chuyên sâu;
  - hoàn tiền và logistics;
  - chat, video hoặc hoa hồng.

---

### RULE 3: Kiến Trúc & Cấu Trúc Thư Mục Chuẩn

#### `frontend/`

Sử dụng cấu trúc React hiện tại và giữ thay đổi nằm trong bối cảnh hiện có:

```text
frontend/
├── src/
│   ├── assets/
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── public/
├── package.json
└── vite.config.ts
```

- Component và utility đang tồn tại là nguồn tham chiếu chính.
- Không tạo duplicate component, service, model hoặc route.
- Không viết logic nghiệp vụ trực tiếp trong `main.tsx`.
- UI mới phải responsive và kiểm tra build/lint.

#### `backend/`

Backend nên dùng modular monolith hoặc MVC/layered phù hợp framework đã chọn:

```text
backend/
├── src/
│   ├── config/
│   ├── modules/
│   ├── common/
│   ├── middleware/
│   └── main.ts
├── test/
├── .env.example
├── package.json
└── Dockerfile
```

- Controller/handler không chứa logic database phức tạp.
- Service/use case xử lý logic nghiệp vụ.
- Repository hoặc data access quản lý truy cập dữ liệu.
- Middleware xử lý auth, authorization, validation và error handling.
- Xử lý lỗi async bằng `try/catch` hoặc cơ chế exception framework và trả HTTP status đúng.

#### `analysis/`

```text
analysis/
├── features/
├── graph/
├── scoring/
├── experiments/
├── synthetic_data/
└── reports/
```

- Công thức, trọng số và scoring version phải được công khai.
- Baseline và ablation phải dùng cùng dữ liệu/seed khi so sánh.
- Không gọi feature engineering thủ công là “huấn luyện AI”.

#### `ai/`

```text
ai/
├── prompts/
├── schemas/
├── evidence_checker/
├── fallbacks/
└── evaluations/
```

- AI output phải khớp JSON schema.
- Mọi claim phải truy vết tới evidence ref được backend cung cấp.
- Không hợp lệ hoặc thiếu bằng chứng phải dùng template fallback.

---

### RULE 4: Chuẩn Hóa Giao Tiếp & Đồng Bộ Dữ Liệu

#### RESTful API

- URL tài nguyên dùng danh từ số nhiều: `/api/lots`, `/api/auctions`, `/api/bids`, `/api/users`.
- `GET`: đọc dữ liệu.
- `POST`: tạo tài nguyên hoặc bắt đầu hành động.
- `PUT/PATCH`: cập nhật tài nguyên.
- `DELETE`: xóa tài nguyên theo rule xác nhận.

#### JSON Response

Thành công:

```json
{
  "success": true,
  "message": "Thông báo ngắn gọn",
  "data": {}
}
```

Thất bại:

```json
{
  "success": false,
  "message": "Nội dung thông báo lỗi",
  "error": "Mã hoặc chi tiết lỗi"
}
```

#### Quy ước đồng bộ dữ liệu

- JSON keys dùng `camelCase`.
- Frontend TypeScript chỉ map type theo OpenAPI hoặc API contract đã thống nhất.
- Không thay đổi response/schema mà không cập nhật tài liệu và test.
- WebSocket event chỉ phát sau khi DB commit thành công.
- `requestId` duy nhất cho retry bid an toàn.
- Giá và thời gian hiệu lực lấy từ server, không tin client clock.

#### AI Evidence JSON

Output AI P0 dự kiến:

```json
{
  "summary": "string",
  "riskLevelLabel": "low | medium | high | insufficient-data",
  "evidenceRefs": [],
  "observableFacts": [],
  "uncertainty": [],
  "reviewQuestions": []
}
```

AI không được kết luận tài khoản gian lận. Quyết định thuộc về Admin sau khi xem bằng chứng.

---

### RULE 5: Quy Chuẩn Code Sạch

- Không hardcode secret, database URL, API key hoặc thông tin nhạy cảm.
- Tất cả credential đọc từ biến môi trường.
- `process.env` chỉ được truy cập qua module cấu hình.
- Frontend không chứa secret hoặc API key.
- API endpoint, màu sắc, typography và hằng số dùng cấu hình/chung cho toàn ứng dụng.
- Biến và hàm đặt theo quy ước PascalCase/camelCase hoặc quy chuẩn TypeScript hiện có.
- Luôn xử lý async bằng `try/catch`, promise rejection hoặc exception middleware.
- Không bỏ `console.log` debug vào commit.
- Xóa unused import, unused variable, duplicate code, dead code và dependency không sử dụng.
- Luôn reuse code, model, service hoặc component hiện có.
- Không refactor hoặc đổi tên file ngoài phạm vi task.

---

### RULE 6: Quy Định Git, Commit & Minh Chứng Đóng Góp

#### Nhánh Git

- `main`: nhánh ổn định, merge bằng Pull Request.
- `develop`: nhánh tích hợp nếu nhóm dùng Git Flow.
- `feat/<short-name>`: tính năng.
- `fix/<short-name>`: sửa lỗi.
- `docs/<short-name>`: tài liệu.
- `test/<short-name>`: test.
- `chore/<short-name>`: công cụ/cấu hình.

#### Commit

Cấm dồn toàn bộ code thành một commit duy nhất ở giai đoạn cuối.

Khuyến nghị định dạng commit kèm MSSV và use case:

```text
[MSSV]_Tên: FEAT - #UCXX - Nội dung ngắn gọn
```

Ví dụ:

```text
[SE000000]_An: FEAT - #UC32 - Thêm đặt bid bằng requestId
[SE000000]_An: TEST - #UC34 - Kiểm thử atomic bid đồng thời
```

#### Pull Request

Mỗi PR cần:

- Mô tả use case hoặc bug được xử lý.
- Không chứa secret, `.env`, API key hoặc PII.
- Có test hoặc hướng dẫn test thủ công.
- Có ít nhất một reviewer.
- Chỉ merge sau khi lint/build/test liên quan đã xanh.
- Có minh chứng UI, log, test report hoặc video nếu thay đổi behavior.

---

## 🧱 3. Quy Tắc Nghiệp Vụ & Kiểm Toán

- Phiên bình thường: `Scheduled → Live → Closed → ResultConfirmed`.
- `Paused` và `Cancelled` chỉ do Admin thao tác kèm lý do.
- Bid phải kiểm tra: phiên Live, quyền bidder, không sở hữu lô, giá tối thiểu, bước giá và thời gian server.
- Bid trong DB phải cập nhật giá và ghi bid atomic.
- Gửi lại cùng `requestId` không được tạo bid trùng.
- Anti-sniping tham khảo: bid hợp lệ trong 60 giây cuối có thể gia hạn 120 giây.
- Khi đóng phiên, chỉ tồn tại 0 hoặc 1 người thắng.
- Không dùng IP riêng hoặc tỷ lệ thua cao để kết luận gian lận.
- Risk score phải đi kèm evidence refs và scoring version.
- Khi dữ liệu không đủ: hiển thị `insufficient-data`.
- Admin xác minh và ghi quyết định; hệ thống không tự khóa tài khoản.
- Audit event append-only dùng chuỗi băm để phát hiện sửa/xóa/chèn trong môi trường demo.
- Không biến hash chain thành bảo đảm bất biến tuyệt đối nếu anchor cũng bị thay đổi.

---

## 🧪 4. Chất Lượng & Kiểm Thử

### Frontend

```bash
cd frontend
npm run lint
npm run build
```

Kiểm tra:

- Responsive trên desktop và mobile.
- Không còn import/variable unused.
- Search và filter đúng dữ liệu nguồn.
- Không có hành động UI gọi tới API giả.

### Backend

- Unit test RBAC và phân quyền.
- State transition test.
- Integration test REST và Socket.IO.
- Concurrent bid test bằng k6 hoặc Locust.
- Invariant: không bid trùng, không giá sai, không hai winner.

### Graph & AI

- So sánh baseline, rule tổng hợp và ablation.
- Ghi Precision@K, Recall@K, F1/PR-AUC nếu có nhãn tin cậy.
- Test JSON validity, evidence ref và unsupported claim.
- Ghi latency p50/p95, cost estimate và fallback khi provider lỗi.
- Tamper test audit log với thêm/sửa/xóa record.

---

## 🔐 5. Biến Môi Trường

Không commit secret. Tạo file `.env` local từ `.env.example`:

```dotenv
DATABASE_URL=postgresql://<user>:<password>@localhost:5432/artivo
JWT_SECRET=<local-development-secret>
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=<local-model-name>
OLLAMA_TIMEOUT_MS=30000
```

Không ghi mật khẩu, token hoặc API key thật vào README, commit hoặc screenshot.

---

## 📁 6. Cấu Trúc Repository

```text
artivo/
├── frontend/           # React + TypeScript + Vite
├── backend/            # API, auth, auction engine, WebSocket
├── analysis/           # features, graph, scoring, synthetic data
├── ai/                 # prompt, JSON schema, evidence checker
├── docs/               # ERD, API, state machine, test report
├── docker/             # Docker Compose và cấu hình hỗ trợ
├── .env.example
├── .gitignore
└── README.md
```

Các thư mục backend, analysis, ai và docker chưa tồn tại trong bản khởi tạo UI hiện tại.

---

## ✅ 7. Final Check Trước Khi Kết Thúc Task

Trước khi finish, bắt buộc kiểm tra:

- Compilation/build không có lỗi.
- React/UI không có lỗi runtime.
- Import, naming và architecture nhất quán.
- Responsive UI đã được kiểm tra.
- API/OpenAPI và database schema nhất quán nếu task liên quan backend.
- Không còn unused import, unused variable, debug log hoặc dependency thừa.
- Không tự thêm feature ngoài request.
- Không tạo mock/fake business data trừ khi user yêu cầu rõ.
- Không commit secret, PII hoặc dữ liệu nhạy cảm.
- PR có test hoặc minh chứng chạy được.

Final response nên ngắn gọn theo cấu trúc:

```text
Implemented:
- ...

Files created:
- ...

Files modified:
- ...

Not implemented:
- ...

Notes:
- ...
```

---

## ⚠️ 8. Giới Hạn Công Khai

- Không có dữ liệu gian lận thực có nhãn trong phạm vi đề tài.
- Kết quả scoring chỉ được đánh giá trên dữ liệu mô phỏng và không khẳng định phát hiện gian lận thật.
- AI chỉ hỗ trợ Admin đọc bằng chứng; không thay quyết định con người.
- Hash chain là tamper-evident trong môi trường demo, không phải bất biến tuyệt đối.

---

## 📚 Tài Liệu Tham Khảo

- Đề tài: `De_tai_2_da_chinh_sua (1).docx`
