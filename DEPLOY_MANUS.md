# DMF NETWORK — Manus deployment

## Cấu hình

1. Dùng Node.js 22.14.0 và pnpm 10.18.0 (đã cố định trong Dockerfile).
2. Tạo Manus Secrets theo `.env.example`: `DATABASE_URL`, `JWT_SECRET`, `CORS_ORIGIN`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` và các biến storage nếu bật upload.
3. `DATABASE_URL` dùng endpoint TiDB Cloud giao thức MySQL, bật SSL (`ssl-mode=REQUIRED`). Không commit giá trị thật.

## Cài đặt, migration, seed

```bash
corepack enable
corepack prepare pnpm@10.18.0 --activate
pnpm install
pnpm db:migrate
pnpm db:seed
```

Manus không tự chạy migration. Phải chạy `pnpm db:migrate` trong release job/terminal có quyền truy cập TiDB trước khi chuyển traffic sang phiên bản mới. Migration dùng `CREATE TABLE IF NOT EXISTS` và bảng `schema_migrations`, nên chạy lại an toàn.

## Build và start

```bash
pnpm typecheck
pnpm build
pnpm start
```

Kiểm tra:

```bash
curl http://localhost:8787/health
curl http://localhost:8787/ready
```

## Lưu ý

- Bản hiện tại có health/readiness, đăng ký/đăng nhập bằng email hoặc số điện thoại, JWT cookie httpOnly, revoke token khi logout và role guard.
- Upload chưa được bật vì chưa có storage Secret của Manus. Khi cung cấp storage, triển khai presigned upload qua adapter, không proxy file lớn qua Express.
- Nạp tiền dùng quy trình duyệt thủ công: thành viên gửi yêu cầu, Admin đối soát và duyệt trước khi cộng số dư. Không sử dụng webhook.
- Upload vẫn fail-closed nếu chưa cấu hình storage Secret; không giả lập upload thành công. API đã validation MIME cho ảnh và video.

## Settlement staking

Không dùng `setInterval` trong web server. Cấu hình Manus Cron/Job gọi lệnh sau mỗi ngày:

```bash
pnpm staking:settle
pnpm campaign:settle
```

Trong Docker runtime, migration đã compile sẵn có thể chạy bằng `pnpm db:migrate:compiled`.

Job staking chỉ xử lý tối đa 100 position `ACTIVE` đã quá hạn mỗi lần chạy, tính lãi kép theo daily rate, hoàn principal + profit vào aDMF, ghi ledger và đánh dấu `COMPLETED`. Job campaign chỉ settlement khi campaign bán hết (`COMPLETED`). Campaign hết hạn nhưng chưa đạt KPI phải qua lựa chọn `EXTEND` hoặc `REFUND`; API hoàn tiền tính 12%/năm theo số ngày và ghi ledger `CAMPAIGN_REFUND`. Chạy migration và test TiDB trước khi dùng thật.
