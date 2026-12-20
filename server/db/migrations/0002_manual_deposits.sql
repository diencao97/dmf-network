CREATE TABLE IF NOT EXISTS deposit_requests (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  amount_vnd BIGINT NOT NULL,
  reference_code VARCHAR(128) NOT NULL,
  receipt_url TEXT NULL,
  note TEXT NULL,
  status ENUM('PENDING','APPROVED','REJECTED') NOT NULL DEFAULT 'PENDING',
  reviewed_by VARCHAR(36) NULL,
  reviewed_at TIMESTAMP NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX deposit_requests_user_idx (user_id),
  INDEX deposit_requests_status_idx (status)
);
