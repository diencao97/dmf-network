import { int, mysqlTable, timestamp, varchar, bigint, mysqlEnum, decimal, index } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: varchar("id", { length: 36 }).primaryKey(),
  email: varchar("email", { length: 255 }).unique(),
  phone: varchar("phone", { length: 32 }).unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  role: mysqlEnum("role", ["MEMBER", "ADMIN"]).notNull().default("MEMBER"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
}, (table) => ({ emailIdx: index("users_email_idx").on(table.email) }));

export const sessions = mysqlTable("sessions", {
  id: varchar("id", { length: 64 }).primaryKey(),
  userId: varchar("user_id", { length: 36 }).notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const campaigns = mysqlTable("campaigns", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  goalVnd: bigint("goal_vnd", { mode: "number" }).notNull(),
  raisedVnd: bigint("raised_vnd", { mode: "number" }).notNull().default(0),
  totalSupplyDmf: int("total_supply_dmf").notNull(),
  soldDmf: int("sold_dmf").notNull().default(0),
  unitPriceVnd: int("unit_price_vnd").notNull(),
  status: mysqlEnum("status", ["ACTIVE", "PAUSED", "COMPLETED"]).notNull().default("ACTIVE"),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
});

export const walletAccounts = mysqlTable("wallet_accounts", {
  userId: varchar("user_id", { length: 36 }).primaryKey(),
  vndBalance: bigint("vnd_balance", { mode: "number" }).notNull().default(0),
  dmfBalance: int("dmf_balance").notNull().default(0),
  admfBalance: decimal("admf_balance", { precision: 20, scale: 4 }).notNull().default("0"),
  vdmfBalance: int("vdmf_balance").notNull().default(0),
  updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
});

export const walletTransactions = mysqlTable("wallet_transactions", {
  id: varchar("id", { length: 36 }).primaryKey(),
  userId: varchar("user_id", { length: 36 }).notNull(),
  type: mysqlEnum("type", ["DEPOSIT", "BUY_DMF", "REDEEM_REWARD", "TASK_REWARD", "CHECKIN_REWARD", "REFERRAL_REWARD", "STAKE_REWARD", "CAMPAIGN_ADMF"]).notNull(),
  amountVnd: bigint("amount_vnd", { mode: "number" }).notNull().default(0),
  amountDmf: int("amount_dmf").notNull().default(0),
  amountVdmf: int("amount_vdmf").notNull().default(0),
  amountAdmf: decimal("amount_admf", { precision: 20, scale: 4 }).notNull().default("0"),
  campaignId: varchar("campaign_id", { length: 36 }),
  idempotencyKey: varchar("idempotency_key", { length: 128 }).notNull().unique(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const checkinClaims = mysqlTable("checkin_claims", { id: varchar("id", { length: 36 }).primaryKey(), userId: varchar("user_id", { length: 36 }).notNull(), claimDate: varchar("claim_date", { length: 10 }).notNull(), streak: int("streak").notNull(), rewardVdmf: int("reward_vdmf").notNull(), createdAt: timestamp("created_at").notNull().defaultNow() });
export const taskClaims = mysqlTable("task_claims", { id: varchar("id", { length: 36 }).primaryKey(), userId: varchar("user_id", { length: 36 }).notNull(), taskId: varchar("task_id", { length: 64 }).notNull(), status: mysqlEnum("status", ["PENDING", "APPROVED", "REJECTED"]).notNull(), reward: int("reward").notNull(), rewardUnit: mysqlEnum("reward_unit", ["aDMF", "vDMF"]).notNull(), createdAt: timestamp("created_at").notNull().defaultNow() });
export const rewardRedemptions = mysqlTable("reward_redemptions", { id: varchar("id", { length: 36 }).primaryKey(), userId: varchar("user_id", { length: 36 }).notNull(), rewardId: varchar("reward_id", { length: 64 }).notNull(), costAdmf: int("cost_admf").notNull(), createdAt: timestamp("created_at").notNull().defaultNow() });
export const stakingPositions = mysqlTable("staking_positions", { id: varchar("id", { length: 36 }).primaryKey(), userId: varchar("user_id", { length: 36 }).notNull(), amountAdmf: int("amount_admf").notNull(), lockDays: int("lock_days").notNull(), dailyRate: decimal("daily_rate", { precision: 10, scale: 6 }).notNull(), startedAt: timestamp("started_at").notNull().defaultNow(), endsAt: timestamp("ends_at").notNull(), status: mysqlEnum("status", ["ACTIVE", "COMPLETED", "CANCELLED"]).notNull(), profitAdmf: int("profit_admf").notNull().default(0), settledAt: timestamp("settled_at") });
export const referralEvents = mysqlTable("referral_events", { id: varchar("id", { length: 36 }).primaryKey(), inviterUserId: varchar("inviter_user_id", { length: 36 }).notNull(), inviteeUserId: varchar("invitee_user_id", { length: 36 }), referralCode: varchar("referral_code", { length: 64 }).notNull(), rewardVdmf: int("reward_vdmf").notNull().default(0), status: mysqlEnum("status", ["PENDING", "QUALIFIED", "PAID"]).notNull(), createdAt: timestamp("created_at").notNull().defaultNow() });
