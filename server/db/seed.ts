import { randomUUID } from "node:crypto";
import { requireDb } from "./client.js";
import { hashPassword } from "../lib/auth.js";

const { pool } = requireDb();
if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
  const adminId = "admin-primary";
  const passwordHash = await hashPassword(process.env.ADMIN_PASSWORD);
  await pool.query("INSERT INTO users (id,email,password_hash,role) VALUES (?,?,?,'ADMIN') ON DUPLICATE KEY UPDATE password_hash=VALUES(password_hash),role='ADMIN'", [adminId, process.env.ADMIN_EMAIL.toLowerCase(), passwordHash]);
  await pool.query("INSERT INTO wallet_accounts (user_id) VALUES (?) ON DUPLICATE KEY UPDATE user_id=user_id", [adminId]);
  console.log(`Seeded admin ${process.env.ADMIN_EMAIL}`);
}
const campaignId = "campaign-2027-01";
await pool.query(
  `INSERT INTO campaigns (id, name, goal_vnd, raised_vnd, total_supply_dmf, sold_dmf, unit_price_vnd, status, start_date, end_date)
   VALUES (?, ?, ?, ?, ?, ?, ?, 'ACTIVE', ?, ?)
   ON DUPLICATE KEY UPDATE name=VALUES(name), goal_vnd=VALUES(goal_vnd), total_supply_dmf=VALUES(total_supply_dmf), unit_price_vnd=VALUES(unit_price_vnd)`,
  [campaignId, "DMF NETWORK / CAMPAIGN 01", 120000000, 45000000, 120000, 45000, 1000, "2027-01-01 00:00:00", "2028-01-01 00:00:00"],
);
console.log(`Seeded campaign ${campaignId} (${randomUUID().slice(0, 8)} audit run)`);
await pool.query("INSERT INTO rewards (id,name,category,cost_admf,stock,status,description) VALUES ('r-ai','Tài khoản AI Starter','Tài khoản AI',800,120,'Đang bán','Bộ công cụ AI hỗ trợ công việc MMO.') ON DUPLICATE KEY UPDATE name=VALUES(name)");
await pool.query("INSERT INTO rewards (id,name,category,cost_admf,stock,status,description) VALUES ('r-credit','Gói tín dụng 100K','Tín dụng',1200,80,'Đang bán','Hỗ trợ chi phí khởi động chiến dịch.') ON DUPLICATE KEY UPDATE name=VALUES(name)");
await pool.query("INSERT INTO tasks (id,title,reward,reward_unit,status,needs_approval,description) VALUES ('t-profile','Hoàn thiện hồ sơ',100,'aDMF','Đang hoạt động',FALSE,'Hoàn thiện thông tin thành viên.') ON DUPLICATE KEY UPDATE title=VALUES(title)");
await pool.query("INSERT INTO notifications (id,title,body,audience,status) VALUES ('n-001','Chào mừng đến DMF NETWORK','Theo dõi thông báo mới tại đây.','Tất cả thành viên','Đã gửi') ON DUPLICATE KEY UPDATE title=VALUES(title)");
await pool.query("INSERT INTO staking_config (id,enabled,daily_rate,min_amount,max_amount,lock_days_json,label) VALUES ('primary',TRUE,0.002,100,100000,'[7,30,90]','Thưởng tăng trưởng aDMF') ON DUPLICATE KEY UPDATE label=VALUES(label)");
await pool.query("INSERT INTO referral_config (id,reward,reward_unit,activation_required,reconciliation_days) VALUES ('primary',800,'vDMF',TRUE,7) ON DUPLICATE KEY UPDATE reward=VALUES(reward)");
await pool.end();
