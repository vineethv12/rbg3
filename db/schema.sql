-- ── Rabbi Global Academy — Database Schema ───────────────────────────────────
-- Run this once in Hostinger hPanel → phpMyAdmin after creating your database.

-- Gallery images table
CREATE TABLE IF NOT EXISTS gallery_images (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  year          INT          NOT NULL,
  caption       VARCHAR(255) NOT NULL DEFAULT '',
  category      VARCHAR(100) NOT NULL DEFAULT 'General',
  filename      VARCHAR(255) NOT NULL,
  uploaded_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_year (year),
  INDEX idx_uploaded (uploaded_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- News / Updates / Stories (home page feed + /admin News manager)
CREATE TABLE IF NOT EXISTS news (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  title      VARCHAR(255) NOT NULL,
  category   VARCHAR(40)  NOT NULL DEFAULT 'News',
  news_date  DATE         NULL,
  summary    TEXT         NULL,
  body       MEDIUMTEXT   NULL,
  image      VARCHAR(255) NULL,
  link_url   VARCHAR(500) NULL,
  is_active  TINYINT(1)   NOT NULL DEFAULT 1,
  created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_active   (is_active),
  INDEX idx_newsdate (news_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Future tables (add here as you expand) ───────────────────────────────────

-- Events / upcoming competitions
-- CREATE TABLE IF NOT EXISTS events (
--   id          INT AUTO_INCREMENT PRIMARY KEY,
--   title       VARCHAR(255) NOT NULL,
--   description TEXT,
--   event_date  DATE NOT NULL,
--   venue       VARCHAR(255),
--   is_active   TINYINT(1) NOT NULL DEFAULT 1,
--   created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
-- ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Announcements / notices
-- CREATE TABLE IF NOT EXISTS announcements (
--   id          INT AUTO_INCREMENT PRIMARY KEY,
--   title       VARCHAR(255) NOT NULL,
--   body        TEXT,
--   is_active   TINYINT(1) NOT NULL DEFAULT 1,
--   created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
-- ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
