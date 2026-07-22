-- ============================================================
--  Rabbi Global Academy — CLEAN RESET DATABASE (schema only, NO data)
--  Generated: 2026-07-22
--
--  This script gives you a completely fresh, empty database:
--   • Drops all old tables (removes every record / test data)
--   • Re-creates all 16 tables with the latest structure
--   • Leaves everything empty, ready for real use
--
--  Usage (Hostinger): hPanel → phpMyAdmin → select your database
--                     → SQL tab → paste this whole file → Go
-- ============================================================

SET FOREIGN_KEY_CHECKS = 0;
SET NAMES utf8mb4;

-- ── Remove all existing tables (full cleanup) ──
DROP TABLE IF EXISTS `portal_users`;
DROP TABLE IF EXISTS `students`;
DROP TABLE IF EXISTS `student_reports`;
DROP TABLE IF EXISTS `events`;
DROP TABLE IF EXISTS `news`;
DROP TABLE IF EXISTS `gallery_images`;
DROP TABLE IF EXISTS `home_images`;
DROP TABLE IF EXISTS `enquiries`;
DROP TABLE IF EXISTS `portal_notifications`;
DROP TABLE IF EXISTS `notification_reads`;
DROP TABLE IF EXISTS `learning_videos`;
DROP TABLE IF EXISTS `learning_video_students`;
DROP TABLE IF EXISTS `password_reset_tokens`;
DROP TABLE IF EXISTS `franchises`;
DROP TABLE IF EXISTS `portal_audit_log`;
DROP TABLE IF EXISTS `featured_videos`;

-- ────────────────────────────────────────────────────────────
-- 1. PORTAL USERS (franchise + student login accounts)
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `portal_users` (
    `id`             INT AUTO_INCREMENT PRIMARY KEY,
    `login_id`       VARCHAR(100) NOT NULL UNIQUE,
    `name`           VARCHAR(255) NOT NULL,
    `password_hash`  VARCHAR(255) NOT NULL,
    `plain_password` VARCHAR(255) NULL DEFAULT NULL,
    `role`           ENUM('franchise','student') NOT NULL,
    `center_id`      VARCHAR(100) NOT NULL DEFAULT '',
    `email`          VARCHAR(255) NOT NULL DEFAULT '',
    `created_at`     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX `idx_role`      (`role`),
    INDEX `idx_center_id` (`center_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ────────────────────────────────────────────────────────────
-- 2. STUDENTS (full enrollment records)
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `students` (
    `id`             INT AUTO_INCREMENT PRIMARY KEY,
    `enrollment_no`  VARCHAR(100) NOT NULL UNIQUE,
    `name`           VARCHAR(255) NOT NULL,
    `center_id`      VARCHAR(100) NOT NULL DEFAULT '',
    `level`          VARCHAR(100) NOT NULL DEFAULT '',
    `status`         ENUM('active','inactive') NOT NULL DEFAULT 'active',
    `join_date`      DATE NULL,
    `dob`            DATE NULL,
    `father_name`    VARCHAR(255) NOT NULL DEFAULT '',
    `mother_contact` VARCHAR(50)  NOT NULL DEFAULT '',
    `mobile`         VARCHAR(50)  NOT NULL DEFAULT '',
    `anniversary`    DATE NULL,
    `photo`          VARCHAR(255) NOT NULL DEFAULT '',
    `address`        TEXT NOT NULL DEFAULT '',
    `blood_group`    VARCHAR(10)  NOT NULL DEFAULT '',
    `gender`         VARCHAR(20)  NOT NULL DEFAULT '',
    `parent_name`    VARCHAR(255) NOT NULL DEFAULT '',
    `parent_contact` VARCHAR(50)  NOT NULL DEFAULT '',
    `email`          VARCHAR(255) NOT NULL DEFAULT '',
    `notes`          TEXT NOT NULL DEFAULT '',
    `reg_no`         VARCHAR(50)  NOT NULL DEFAULT '',
    `created_at`     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX `idx_center_id`     (`center_id`),
    INDEX `idx_status`        (`status`),
    INDEX `idx_enrollment_no` (`enrollment_no`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ────────────────────────────────────────────────────────────
-- 3. STUDENT REPORTS (attendance + skill metrics)
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `student_reports` (
    `id`                    INT AUTO_INCREMENT PRIMARY KEY,
    `enrollment_no`         VARCHAR(100) NOT NULL,
    `center_id`             VARCHAR(100) NOT NULL DEFAULT '',
    `report_date`           DATE NOT NULL,
    `attendance`            ENUM('present','absent') NOT NULL DEFAULT 'present',
    `sw_direct_view`        TINYINT NOT NULL DEFAULT 0,
    `sw_indirect_view`      TINYINT NOT NULL DEFAULT 0,
    `sw_right_hand_writing` TINYINT NOT NULL DEFAULT 0,
    `sw_left_hand_writing`  TINYINT NOT NULL DEFAULT 0,
    `number_drop`           INT NOT NULL DEFAULT 0,
    `decimal_drop`          INT NOT NULL DEFAULT 0,
    `pagework_type`         ENUM('class','homework') NOT NULL DEFAULT 'class',
    `book_a_page`           INT NOT NULL DEFAULT 0,
    `book_b_page`           INT NOT NULL DEFAULT 0,
    `hw_book_a_page`        INT NOT NULL DEFAULT 0,
    `hw_book_b_page`        INT NOT NULL DEFAULT 0,
    `activity`              TEXT NOT NULL DEFAULT '',
    `created_at`            DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at`            DATETIME NULL DEFAULT NULL,
    INDEX `idx_enrollment_no` (`enrollment_no`),
    INDEX `idx_center_id`     (`center_id`),
    INDEX `idx_report_date`   (`report_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ────────────────────────────────────────────────────────────
-- 4. EVENTS (competitions & academy events)
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `events` (
    `id`             INT AUTO_INCREMENT PRIMARY KEY,
    `event_date`     DATE NULL,
    `month`          VARCHAR(20)  NOT NULL DEFAULT '',
    `day`            VARCHAR(10)  NOT NULL DEFAULT '',
    `date_range`     VARCHAR(100) NOT NULL DEFAULT '',
    `badge`          VARCHAR(50)  NOT NULL DEFAULT '',
    `status_label`   VARCHAR(50)  NOT NULL DEFAULT '',
    `status_type`    ENUM('open','soon','early','closed') NOT NULL DEFAULT 'soon',
    `title`          VARCHAR(255) NOT NULL,
    `subtitle`       VARCHAR(255) NOT NULL DEFAULT '',
    `description`    TEXT NOT NULL DEFAULT '',
    `venue`          VARCHAR(255) NOT NULL DEFAULT '',
    `format`         VARCHAR(100) NOT NULL DEFAULT '',
    `participants`   VARCHAR(100) NOT NULL DEFAULT '',
    `register_url`   VARCHAR(500) NOT NULL DEFAULT '',
    `register_label` VARCHAR(100) NOT NULL DEFAULT '',
    `brochure_url`   VARCHAR(500) NOT NULL DEFAULT '',
    `deadline`       VARCHAR(100) NOT NULL DEFAULT '',
    `is_active`      TINYINT(1) NOT NULL DEFAULT 1,
    `created_at`     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX `idx_is_active`  (`is_active`),
    INDEX `idx_event_date` (`event_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ────────────────────────────────────────────────────────────
-- 5. NEWS / UPDATES / STORIES (home page feed + admin manager)
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `news` (
    `id`         INT AUTO_INCREMENT PRIMARY KEY,
    `title`      VARCHAR(255) NOT NULL,
    `category`   VARCHAR(40)  NOT NULL DEFAULT 'News',
    `news_date`  DATE NULL,
    `summary`    TEXT NULL,
    `body`       MEDIUMTEXT NULL,
    `image`      VARCHAR(255) NULL,
    `video`      VARCHAR(255) NULL DEFAULT NULL,
    `link_url`   VARCHAR(500) NULL,
    `is_active`  TINYINT(1) NOT NULL DEFAULT 1,
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX `idx_active`   (`is_active`),
    INDEX `idx_newsdate` (`news_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ────────────────────────────────────────────────────────────
-- 6. GALLERY IMAGES & VIDEOS (website photo/video gallery)
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `gallery_images` (
    `id`           INT AUTO_INCREMENT PRIMARY KEY,
    `year`         INT NULL DEFAULT NULL,
    `caption`      VARCHAR(255) NOT NULL DEFAULT '',
    `category`     VARCHAR(100) NOT NULL DEFAULT 'General',
    `display_type` ENUM('year','category') NOT NULL DEFAULT 'year',
    `media_type`   ENUM('image','video') NOT NULL DEFAULT 'image',
    `filename`     VARCHAR(255) NOT NULL,
    `uploaded_at`  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX `idx_year`       (`year`),
    INDEX `idx_media_type` (`media_type`),
    INDEX `idx_category`   (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ────────────────────────────────────────────────────────────
-- 7. HOME IMAGES (hero / gallery / awards / founders sections)
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `home_images` (
    `id`          INT AUTO_INCREMENT PRIMARY KEY,
    `section`     ENUM('hero','gallery','awards','founders') NOT NULL,
    `filename`    VARCHAR(255) NOT NULL,
    `caption`     VARCHAR(255) NOT NULL DEFAULT '',
    `sort_order`  INT NOT NULL DEFAULT 0,
    `uploaded_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX `idx_section` (`section`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ────────────────────────────────────────────────────────────
-- 8. ENQUIRIES (contact / enroll form leads)
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `enquiries` (
    `id`           INT AUTO_INCREMENT PRIMARY KEY,
    `name`         VARCHAR(255) NOT NULL,
    `phone`        VARCHAR(50)  NOT NULL,
    `email`        VARCHAR(255) NOT NULL DEFAULT '',
    `city`         VARCHAR(100) NOT NULL DEFAULT '',
    `program`      VARCHAR(50)  NOT NULL DEFAULT '',
    `message`      TEXT NOT NULL DEFAULT '',
    `source`       VARCHAR(100) NOT NULL DEFAULT 'website',
    `status`       ENUM('new','contacted','resolved') NOT NULL DEFAULT 'new',
    `submitted_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX `idx_status`       (`status`),
    INDEX `idx_program`      (`program`),
    INDEX `idx_submitted_at` (`submitted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ────────────────────────────────────────────────────────────
-- 9. PORTAL NOTIFICATIONS (admin → centers/students, center → students)
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `portal_notifications` (
    `id`                   INT AUTO_INCREMENT PRIMARY KEY,
    `scope`                ENUM('all_centers','all_students','center_students','student') NOT NULL,
    `target_center_id`     VARCHAR(100) NOT NULL DEFAULT '',
    `target_enrollment_no` VARCHAR(100) NOT NULL DEFAULT '',
    `title`                VARCHAR(255) NOT NULL,
    `message`              TEXT NOT NULL,
    `sender_role`          ENUM('admin','franchise') NOT NULL DEFAULT 'admin',
    `sender_id`            VARCHAR(100) NOT NULL DEFAULT '',
    `created_at`           DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX `idx_scope`             (`scope`),
    INDEX `idx_target_center_id`  (`target_center_id`),
    INDEX `idx_target_enrollment` (`target_enrollment_no`),
    INDEX `idx_created_at`        (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ────────────────────────────────────────────────────────────
-- 10. NOTIFICATION READS (per-user read receipts)
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `notification_reads` (
    `id`              INT AUTO_INCREMENT PRIMARY KEY,
    `notification_id` INT NOT NULL,
    `login_id`        VARCHAR(100) NOT NULL,
    `read_at`         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY `uq_notif_user` (`notification_id`, `login_id`),
    INDEX `idx_login_id` (`login_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ────────────────────────────────────────────────────────────
-- 11. LEARNING VIDEOS (temporary videos shared by franchise)
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `learning_videos` (
    `id`          INT AUTO_INCREMENT PRIMARY KEY,
    `center_id`   VARCHAR(100) NOT NULL,
    `title`       VARCHAR(255) NOT NULL DEFAULT 'Learning Video',
    `filename`    VARCHAR(255) NOT NULL,
    `uploaded_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `expires_at`  DATETIME NOT NULL,
    INDEX `idx_center_id`  (`center_id`),
    INDEX `idx_expires_at` (`expires_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ────────────────────────────────────────────────────────────
-- 12. LEARNING VIDEO STUDENTS (which students can see which video)
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `learning_video_students` (
    `id`            INT AUTO_INCREMENT PRIMARY KEY,
    `video_id`      INT NOT NULL,
    `enrollment_no` VARCHAR(100) NOT NULL,
    UNIQUE KEY `uq_video_student` (`video_id`, `enrollment_no`),
    INDEX `idx_enrollment_no` (`enrollment_no`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ────────────────────────────────────────────────────────────
-- 13. PASSWORD RESET TOKENS (forgot-password flow)
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `password_reset_tokens` (
    `id`         INT AUTO_INCREMENT PRIMARY KEY,
    `token`      VARCHAR(64)  NOT NULL UNIQUE,
    `email`      VARCHAR(255) NOT NULL,
    `expires_at` DATETIME NOT NULL,
    `used`       TINYINT(1) NOT NULL DEFAULT 0,
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX `idx_token` (`token`),
    INDEX `idx_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ────────────────────────────────────────────────────────────
-- 14. FRANCHISES (website "Our Centers" list, managed in /admin)
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `franchises` (
    `id`         INT AUTO_INCREMENT PRIMARY KEY,
    `academy`    VARCHAR(255) NOT NULL,
    `head`       VARCHAR(255) NOT NULL,
    `area`       VARCHAR(255) NOT NULL DEFAULT '',
    `city`       VARCHAR(100) NOT NULL DEFAULT '',
    `photo`      VARCHAR(500) NOT NULL DEFAULT '',
    `sort_order` INT NOT NULL DEFAULT 0,
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX `idx_sort_order` (`sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ────────────────────────────────────────────────────────────
-- 15. PORTAL AUDIT LOG (all admin / franchise / student actions)
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `portal_audit_log` (
    `id`         INT AUTO_INCREMENT PRIMARY KEY,
    `action`     VARCHAR(80)  NOT NULL,
    `actor_id`   VARCHAR(120) NOT NULL DEFAULT '',
    `actor_role` VARCHAR(30)  NOT NULL DEFAULT '',
    `actor_name` VARCHAR(255) NOT NULL DEFAULT '',
    `target`     VARCHAR(255) NOT NULL DEFAULT '',
    `detail`     TEXT NOT NULL DEFAULT '',
    `changes`    TEXT NOT NULL DEFAULT '',
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX `idx_action`     (`action`),
    INDEX `idx_actor_role` (`actor_role`),
    INDEX `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ────────────────────────────────────────────────────────────
-- 16. FEATURED VIDEOS (YouTube learning videos on the website)
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `featured_videos` (
    `id`         INT AUTO_INCREMENT PRIMARY KEY,
    `youtube_id` VARCHAR(20)  NOT NULL DEFAULT '',
    `title`      VARCHAR(255) NOT NULL DEFAULT '',
    `level`      VARCHAR(50)  NOT NULL DEFAULT '',
    `sort_order` INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- portal_users profile photo column (franchise center photos)
ALTER TABLE `portal_users`
    ADD COLUMN IF NOT EXISTS `photo` VARCHAR(255) NOT NULL DEFAULT '' AFTER `email`;

SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================
--  DONE — 16 empty tables created. Database is fully clean.
--  Next steps:
--   1. Edit public/config.php with your real DB credentials
--   2. Upload the site files (see DEPLOY.md)
--   3. Create franchise accounts from /admin → Student Portal
-- ============================================================
