CREATE TABLE IF NOT EXISTS checkin_claims (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  claim_date DATE NOT NULL,
  streak INT NOT NULL DEFAULT 1,
  reward_vdmf INT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY checkin_user_date (user_id, claim_date)
);

CREATE TABLE IF NOT EXISTS task_claims (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  task_id VARCHAR(64) NOT NULL,
  status ENUM('PENDING','APPROVED','REJECTED') NOT NULL DEFAULT 'PENDING',
  reward INT NOT NULL,
  reward_unit ENUM('aDMF','vDMF') NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY task_user_once (user_id, task_id)
);

CREATE TABLE IF NOT EXISTS reward_redemptions (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  reward_id VARCHAR(64) NOT NULL,
  cost_admf INT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY redemption_idempotency (user_id, reward_id, created_at)
);

CREATE TABLE IF NOT EXISTS staking_positions (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  amount_admf INT NOT NULL,
  lock_days INT NOT NULL,
  daily_rate DECIMAL(10,6) NOT NULL,
  started_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  ends_at TIMESTAMP NOT NULL,
  status ENUM('ACTIVE','COMPLETED','CANCELLED') NOT NULL DEFAULT 'ACTIVE'
);

CREATE TABLE IF NOT EXISTS referral_events (
  id VARCHAR(36) PRIMARY KEY,
  inviter_user_id VARCHAR(36) NOT NULL,
  invitee_user_id VARCHAR(36) NULL,
  referral_code VARCHAR(64) NOT NULL,
  reward_vdmf INT NOT NULL DEFAULT 0,
  status ENUM('PENDING','QUALIFIED','PAID') NOT NULL DEFAULT 'PENDING',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX referral_inviter_idx (inviter_user_id)
);
