import { randomUUID } from "node:crypto";
import { requireDb } from "../db/client.js";

const { pool } = requireDb();
let settled = 0;
try {
  await pool.query("UPDATE campaigns SET status='OUTCOME_PENDING' WHERE status='ACTIVE' AND end_date <= CURRENT_TIMESTAMP AND sold_dmf < total_supply_dmf");
  const [campaignRows] = await pool.query("SELECT id FROM campaigns WHERE status='COMPLETED'");
  for (const campaign of campaignRows as any[]) {
    const [buyers] = await pool.query("SELECT user_id AS userId,SUM(amount_dmf) AS dmfAmount FROM wallet_transactions WHERE campaign_id=? AND type='BUY_DMF' GROUP BY user_id", [campaign.id]);
    for (const buyer of buyers as any[]) {
      const dmfAmount = Number(buyer.dmfAmount || 0);
      if (dmfAmount <= 0) continue;
      const connection = await pool.getConnection();
      try {
        await connection.beginTransaction();
        const admfAmount = dmfAmount * 2;
        const [result] = await connection.query("INSERT IGNORE INTO campaign_admf_settlements (id,campaign_id,user_id,dmf_amount,admf_amount) VALUES (?,?,?,?,?)", [randomUUID(), campaign.id, buyer.userId, dmfAmount, admfAmount]);
        if ((result as any).affectedRows === 1) {
          await connection.query("UPDATE wallet_accounts SET admf_balance=admf_balance+? WHERE user_id=?", [admfAmount, buyer.userId]);
          await connection.query("INSERT INTO wallet_transactions (id,user_id,type,amount_vnd,amount_dmf,amount_admf,idempotency_key,campaign_id) VALUES (?,?,\'CAMPAIGN_ADMF\',0,0,?,?,?)", [randomUUID(), buyer.userId, admfAmount, `campaign-admf:${campaign.id}:${buyer.userId}`, campaign.id]);
          settled += 1;
        }
        await connection.commit();
      } catch (error) { await connection.rollback(); throw error; }
      finally { connection.release(); }
    }
    await pool.query("UPDATE campaigns SET status='COMPLETED' WHERE id=?", [campaign.id]);
  }
  console.log(`Campaign settlement completed: ${settled} account(s)`);
} catch (error) {
  console.error("Campaign settlement failed", error);
  process.exitCode = 1;
} finally { await pool.end(); }
