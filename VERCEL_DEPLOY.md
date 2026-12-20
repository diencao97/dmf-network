# DMF NETWORK — Deploy lên Vercel

## Kiến trúc

- Frontend Vite được build vào `dist-dmf-next`.
- Express API được chạy dạng Vercel Node.js Function tại `api/index.ts`.
- Các route `/api/*` được rewrite về Express app.
- Database vẫn là TiDB Cloud/MySQL bên ngoài; Vercel không lưu dữ liệu nghiệp vụ trong filesystem.

## Deploy bằng Vercel Dashboard

1. Đưa source lên GitHub/GitLab hoặc upload repository vào Vercel.
2. Chọn framework preset `Vite`.
3. Giữ Build Command: `pnpm vercel-build`.
4. Giữ Output Directory: `dist-dmf-next`.
5. Khai báo các Environment Variables cho `Production`:

```text
NODE_ENV=production
DATABASE_URL=mysql://...
JWT_SECRET=<random-secret-at-least-32-characters>
CORS_ORIGIN=https://<your-project>.vercel.app
```

Nếu bật upload private storage thì khai báo thêm các biến `STORAGE_*` trong `.env.example`.

## Migration và seed

Vercel không tự chạy migration trong mỗi request. Chạy migration một lần từ máy quản trị hoặc CI có quyền truy cập TiDB:

```bash
pnpm install --frozen-lockfile
pnpm db:migrate
pnpm db:seed
```

Không đưa `DATABASE_URL`, `JWT_SECRET`, mật khẩu admin hoặc storage secret vào Git.

## Kiểm tra sau deploy

```text
https://<your-project>.vercel.app/health
https://<your-project>.vercel.app/ready
https://<your-project>.vercel.app/api/health
```

`/health` chỉ kiểm tra function. `/ready` kiểm tra thêm kết nối TiDB và cần trả HTTP 200 khi database đã sẵn sàng.

## Lưu ý production

- Không chạy scheduler bằng `setInterval` trong Vercel Function. Dùng Vercel Cron hoặc một job runner bên ngoài gọi các settlement job với secret bảo vệ.
- Luồng nạp tiền vẫn duyệt thủ công, không dùng webhook thanh toán.
- Cần kiểm tra CORS nếu frontend được gắn custom domain khác với API.
- Trước khi mở chiến dịch thật, phải chạy migration trên database staging, test giao dịch mua DMF, hoàn tiền, đổi quyền lợi và đối soát ví.
