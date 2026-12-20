# DMF NETWORK

DMF NETWORK là dashboard thành viên và hệ thống quản trị cho chiến dịch DMF, gồm frontend Vite, Express API, Drizzle ORM và TiDB Cloud/MySQL.

## Production stack

- Frontend: React + Vite
- API: Express chạy trên Vercel Node.js Function
- Database: TiDB Cloud, giao thức MySQL
- Package manager: pnpm 10.18.0

## Deploy production

Xem hướng dẫn đầy đủ tại [VERCEL_DEPLOY.md](./VERCEL_DEPLOY.md).

Các bước chính:

```bash
pnpm install --frozen-lockfile
pnpm db:migrate
pnpm db:seed
pnpm vercel-build
```

Trên Vercel phải khai báo `NODE_ENV`, `DATABASE_URL`, `JWT_SECRET` và `CORS_ORIGIN` trong Environment Variables của môi trường **Production**.

Không commit `.env`, mật khẩu, JWT secret, database credentials hoặc storage credentials.
