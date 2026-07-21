-- ── XAMPP LOCAL SETUP — Run this ONCE in phpMyAdmin ──────────────────────────
-- Go to: http://localhost/phpmyadmin
-- Select your database (e.g. rabbi_local) → click SQL tab → paste all → Go

DROP TABLE IF EXISTS gallery_images;
DROP TABLE IF EXISTS events;

-- Gallery images (photos + videos)
CREATE TABLE gallery_images (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  year         INT          NULL DEFAULT NULL,
  caption      VARCHAR(255) NOT NULL DEFAULT '',
  category     VARCHAR(100) NOT NULL DEFAULT 'General',
  display_type ENUM('year','category') NOT NULL DEFAULT 'year',
  media_type   ENUM('image','video')   NOT NULL DEFAULT 'image',
  filename     VARCHAR(255) NOT NULL,
  uploaded_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_year     (year),
  INDEX idx_uploaded (uploaded_at),
  INDEX idx_display  (display_type),
  INDEX idx_media    (media_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Upcoming events (sorted by event_date ascending — nearest first)
CREATE TABLE events (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  event_date     DATE         NULL DEFAULT NULL,
  month          VARCHAR(20)  NOT NULL DEFAULT '',
  day            VARCHAR(5)   NOT NULL DEFAULT '',
  date_range     VARCHAR(80)  NOT NULL DEFAULT '',
  badge          VARCHAR(60)  NOT NULL DEFAULT '',
  status_label   VARCHAR(60)  NOT NULL DEFAULT 'Coming Soon',
  status_type    ENUM('open','soon','early','closed') NOT NULL DEFAULT 'soon',
  title          VARCHAR(255) NOT NULL DEFAULT 'Rabbi Global Academy',
  subtitle       VARCHAR(255) NOT NULL DEFAULT '',
  description    TEXT         NOT NULL,
  venue          VARCHAR(255) NOT NULL DEFAULT '',
  format         VARCHAR(100) NOT NULL DEFAULT '',
  participants   VARCHAR(100) NOT NULL DEFAULT '',
  register_url   VARCHAR(500) NOT NULL DEFAULT '',
  register_label VARCHAR(100) NOT NULL DEFAULT 'Register Now',
  brochure_url   VARCHAR(500) NOT NULL DEFAULT '',
  deadline       VARCHAR(150) NOT NULL DEFAULT '',
  is_active      TINYINT(1)   NOT NULL DEFAULT 1,
  created_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_active     (is_active),
  INDEX idx_event_date (event_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── HOSTINGER ONLY: add new columns to existing events table ─────────────────
-- (Run this instead of the DROP+CREATE above if your events table already exists)
--
-- ALTER TABLE events
--   ADD COLUMN event_date   DATE         NULL DEFAULT NULL AFTER id,
--   ADD COLUMN brochure_url VARCHAR(500) NOT NULL DEFAULT '' AFTER register_label,
--   DROP COLUMN sort_order,
--   ADD INDEX idx_event_date (event_date);
