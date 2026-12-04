-- ============================================================================
-- KrishiSetu - Additive Agricultural Loans Migration
-- Strictly isolated from Schemes tables (zero-regression)
-- ============================================================================

USE krishisetu;

-- 1. Table: loan_categories
CREATE TABLE IF NOT EXISTS loan_categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(64) NOT NULL UNIQUE,
  name_en VARCHAR(128) NOT NULL,
  name_hi VARCHAR(128) NOT NULL,
  icon VARCHAR(16) NOT NULL DEFAULT '🏦',
  display_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Table: loans
CREATE TABLE IF NOT EXISTS loans (
  id VARCHAR(64) PRIMARY KEY,
  code VARCHAR(32) NOT NULL UNIQUE,
  slug VARCHAR(128) NOT NULL UNIQUE,
  name_en VARCHAR(255) NOT NULL,
  name_hi VARCHAR(255) NOT NULL,
  category_id INT NOT NULL,
  issuing_body VARCHAR(512) NOT NULL,
  issuing_body_hi VARCHAR(512),
  summary_en TEXT NOT NULL,
  summary_hi TEXT NOT NULL,
  benefits JSON NOT NULL,
  eligibility JSON NOT NULL,
  documents_required JSON NOT NULL,
  steps JSON NOT NULL,
  official_url VARCHAR(512) NOT NULL,
  apply_url VARCHAR(512) NULL,
  tags JSON NULL,
  keywords JSON NULL,
  subsidy_highlight VARCHAR(512) NOT NULL,
  interest_rate VARCHAR(512) NOT NULL,
  max_loan_amount VARCHAR(512) NOT NULL,
  collateral_info VARCHAR(512) NOT NULL,
  repayment_tenure VARCHAR(512) NOT NULL,
  badge VARCHAR(64) DEFAULT 'General',
  min_land_hectares DECIMAL(5,2) DEFAULT 0.00,
  max_land_hectares DECIMAL(5,2) DEFAULT 999.00,
  target_beneficiary VARCHAR(512),
  deadline VARCHAR(64) NULL,
  last_verified_date VARCHAR(64) NOT NULL,
  source_url VARCHAR(512) NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_loans_category FOREIGN KEY (category_id) REFERENCES loan_categories(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Table: loan_documents
CREATE TABLE IF NOT EXISTS loan_documents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  loan_id VARCHAR(64) NOT NULL,
  title VARCHAR(255) NOT NULL,
  url VARCHAR(512) NOT NULL,
  doc_type VARCHAR(32) NOT NULL DEFAULT 'Portal',
  source_name VARCHAR(255) NOT NULL,
  year VARCHAR(8) DEFAULT '2026',
  verified_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_loan_docs_loan FOREIGN KEY (loan_id) REFERENCES loans(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Table: saved_loans
CREATE TABLE IF NOT EXISTS saved_loans (
  user_id INT NOT NULL,
  loan_id VARCHAR(64) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, loan_id),
  CONSTRAINT fk_saved_loans_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_saved_loans_loan FOREIGN KEY (loan_id) REFERENCES loans(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
