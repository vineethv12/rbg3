-- ── Run this ONCE in phpMyAdmin after schema-update.sql ───────────────────────
-- Adds video support to the gallery_images table.

ALTER TABLE gallery_images
  ADD COLUMN media_type ENUM('image','video') NOT NULL DEFAULT 'image' AFTER display_type;
