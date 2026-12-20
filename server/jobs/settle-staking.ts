import { requireDb } from "../db/client.js";
import { randomUUID } from "node:crypto";

const { pool } = requireDb();
const connection = await pool.getConnection();
let settled = 0;
try {
  const [rows] = await connection.query("SELECT id,user_id AS userId,amount_admf AS amountAdmf,lock_days AS lockDays,daily_rate AS dailyRate FROM staking_positions WHERE status='ACTIVE' AND ends_at <= CURRENT_TIMESTAMP ORDER BY ends_at ASC LIMIT 100");
  for (const position of rows as any[]) {
    await connection.beginTransaction();
    try {
    const principal = Number(position.amountAdmf);
    const days = Number(position.lockDays);
    const rate = Number(position.dailyRate);
    const profit = Math.max(0, Math.round(principal * (Math.pow(1 + rate, days) - 1)));
    await connection.query("UPDATE wallet_accounts SET admf_balance=admf_balance+? WHERE user_id=?", [principal + profit, position.userId]);
    await connection.query("INSERT INTO wallet_transactions (id,user_id,type,amount_vnd,amount_dmf,amount_admf,idempotency_key) VALUES (?,?,\'STAKE_REWARD\',0,0,?,?)", [randomUUID(), position.userId, principal + profit, `stake-settle:${position.id}`]);
    await connection.query("UPDATE staking_positions SET status='COMPLETED',profit_admf=?,settled_at=CURRENT_TIMESTAMP WHERE id=? AND status='ACTIVE'", [profit, position.id]);
    settled += 1;
    await connection.commit();
    } catch (error) { await connection.rollback(); throw error; }
  }
  console.log(`Staking settlement completed: ${settled} position(s)`);
} catch (error) {
  await connection.rollback();
  console.error("Staking settlement failed", error);
  process.exitCode = 1;
} finally { connection.release(); await pool.end(); }
