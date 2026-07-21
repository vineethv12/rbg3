-- ── Run this ONCE in Hostinger phpMyAdmin to add custom category support ──────
-- Go to: hPanel → phpMyAdmin → select your database → SQL tab → paste & run

ALTER TABLE gallery_images
  MODIFY COLUMN year INT NULL DEFAULT NULL,
  ADD COLUMN display_type ENUM('year','category') NOT NULL DEFAULT 'year' AFTER category;

-- All existing photos keep display_type = 'year' automatically.
