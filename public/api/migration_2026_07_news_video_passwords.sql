-- Migration: July 2026 — news videos + admin-visible portal passwords
-- Run this in phpMyAdmin against the production database.

-- 1) News posts can now have a video (photo OR video per post)
ALTER TABLE news
  ADD COLUMN video VARCHAR(255) NULL DEFAULT NULL AFTER image;

-- 2) Store a plain-text copy of portal passwords so the admin panel can show them.
--    Existing accounts will show "—" until their password is next set/reset/changed.
ALTER TABLE portal_users
  ADD COLUMN plain_password VARCHAR(255) NULL DEFAULT NULL AFTER password_hash;
