Brochure-- ============================================================
--  Rabbi Global Academy — FULL DATABASE EXPORT (schema + data)
--  Generated: 2026-07-22
--  Usage: phpMyAdmin → select your database → SQL tab → paste → Go
--  Run ONCE on a fresh (empty) database.
-- ============================================================

-- ============================================================
--  Rabbi Global Academy — Complete Database (clean, all-in-one)
--  All tables + every migration already merged in. Run ONCE on a
--  fresh database: phpMyAdmin → [your DB] → SQL tab → paste → Go
--  Hostinger: hPanel → Databases → phpMyAdmin
--  Safe to re-run: every statement uses IF NOT EXISTS.
-- ============================================================

SET FOREIGN_KEY_CHECKS = 0;
SET NAMES utf8mb4;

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

SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================
--  UPGRADE PATCH — only needed if your database ALREADY EXISTS
--  from an older version. Safe to run multiple times.
--  (Skip this entire section on a fresh database.)
-- ============================================================

ALTER TABLE `portal_users`
    ADD COLUMN IF NOT EXISTS `plain_password` VARCHAR(255) NULL DEFAULT NULL AFTER `password_hash`;

ALTER TABLE `students`
    ADD COLUMN IF NOT EXISTS `father_name`    VARCHAR(255) NOT NULL DEFAULT '' AFTER `dob`,
    ADD COLUMN IF NOT EXISTS `mother_contact` VARCHAR(50)  NOT NULL DEFAULT '' AFTER `father_name`,
    ADD COLUMN IF NOT EXISTS `mobile`         VARCHAR(50)  NOT NULL DEFAULT '' AFTER `mother_contact`,
    ADD COLUMN IF NOT EXISTS `anniversary`    DATE NULL AFTER `mobile`,
    ADD COLUMN IF NOT EXISTS `photo`          VARCHAR(255) NOT NULL DEFAULT '' AFTER `anniversary`,
    ADD COLUMN IF NOT EXISTS `address`        TEXT NOT NULL DEFAULT '' AFTER `photo`,
    ADD COLUMN IF NOT EXISTS `blood_group`    VARCHAR(10)  NOT NULL DEFAULT '' AFTER `address`,
    ADD COLUMN IF NOT EXISTS `gender`         VARCHAR(20)  NOT NULL DEFAULT '' AFTER `blood_group`,
    ADD COLUMN IF NOT EXISTS `parent_name`    VARCHAR(255) NOT NULL DEFAULT '' AFTER `gender`,
    ADD COLUMN IF NOT EXISTS `parent_contact` VARCHAR(50)  NOT NULL DEFAULT '' AFTER `parent_name`,
    ADD COLUMN IF NOT EXISTS `email`          VARCHAR(255) NOT NULL DEFAULT '' AFTER `parent_contact`,
    ADD COLUMN IF NOT EXISTS `notes`          TEXT NOT NULL DEFAULT '' AFTER `email`,
    ADD COLUMN IF NOT EXISTS `reg_no`         VARCHAR(50)  NOT NULL DEFAULT '' AFTER `notes`;

ALTER TABLE `student_reports`
    ADD COLUMN IF NOT EXISTS `hw_book_a_page` INT NOT NULL DEFAULT 0 AFTER `book_b_page`,
    ADD COLUMN IF NOT EXISTS `hw_book_b_page` INT NOT NULL DEFAULT 0 AFTER `hw_book_a_page`,
    ADD COLUMN IF NOT EXISTS `updated_at`     DATETIME NULL DEFAULT NULL AFTER `created_at`;

ALTER TABLE `news`
    ADD COLUMN IF NOT EXISTS `video` VARCHAR(255) NULL DEFAULT NULL AFTER `image`;

ALTER TABLE `gallery_images`
    ADD COLUMN IF NOT EXISTS `display_type` ENUM('year','category') NOT NULL DEFAULT 'year' AFTER `category`,
    ADD COLUMN IF NOT EXISTS `media_type`   ENUM('image','video') NOT NULL DEFAULT 'image' AFTER `display_type`,
    MODIFY COLUMN `year` INT NULL DEFAULT NULL;

ALTER TABLE `home_images`
    MODIFY COLUMN `section` ENUM('hero','gallery','awards','founders') NOT NULL;

ALTER TABLE `portal_audit_log`
    ADD COLUMN IF NOT EXISTS `actor_name` VARCHAR(255) NOT NULL DEFAULT '' AFTER `actor_role`,
    ADD COLUMN IF NOT EXISTS `changes`    TEXT NOT NULL DEFAULT '' AFTER `detail`;

-- ============================================================
--  DONE — 15 tables, fully up to date.
--
--  Next steps:
--  1. Edit public/config.php with your real DB credentials
--  2. Upload the site files to public_html/ (see DEPLOY.md)
--  3. Ensure public_html/uploads/ exists with permission 755
-- ============================================================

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

ALTER TABLE `portal_users`
    ADD COLUMN IF NOT EXISTS `photo` VARCHAR(255) NOT NULL DEFAULT '' AFTER `email`;

-- ============================================================
--  DATA — current live records
-- ============================================================
SET FOREIGN_KEY_CHECKS = 0;

-- Data: portal_users (17 rows)
INSERT INTO `portal_users` (`login_id`, `name`, `password_hash`, `plain_password`, `role`, `center_id`, `email`, `photo`, `created_at`) VALUES ('RGA-HSR', 'HSR Layout', '4c09ce80c8f63dbc9d5299dfa7816fce7a74d1352ea029de33e8ea4baf49c1fd', NULL, 'franchise', '', '', '', '2026-06-15 12:14:57');
INSERT INTO `portal_users` (`login_id`, `name`, `password_hash`, `plain_password`, `role`, `center_id`, `email`, `photo`, `created_at`) VALUES ('RGA-DEMO-ARJUN-01', 'Arjun Kumar', '064e43ad99e67089008f9c534e0caff0c5b813465ac18b9069a86827b494ecb9', NULL, 'student', 'RGA-DEMO', '', '', '2026-06-15 12:26:59');
INSERT INTO `portal_users` (`login_id`, `name`, `password_hash`, `plain_password`, `role`, `center_id`, `email`, `photo`, `created_at`) VALUES ('RGA-DEMO-PRIYA-01', 'Priya Sharma', 'd762645928f6aae2663ed01b485e38e066d3f3088371fc027a45ab72b3dd841c', NULL, 'student', 'RGA-DEMO', '', '', '2026-06-15 12:27:46');
INSERT INTO `portal_users` (`login_id`, `name`, `password_hash`, `plain_password`, `role`, `center_id`, `email`, `photo`, `created_at`) VALUES ('RGA-TEST-ARJUN-01', 'Arjun Kumar', '9c6c16d21d63839fdf458e5467adb9da038fef3d8daa524632f8d601ea595a7d', 'test123', 'student', 'RGA-TEST', '', '', '2026-06-15 12:35:08');
INSERT INTO `portal_users` (`login_id`, `name`, `password_hash`, `plain_password`, `role`, `center_id`, `email`, `photo`, `created_at`) VALUES ('RGA-TEST2-ARJUN-01', 'Arjun Kumar', '064e43ad99e67089008f9c534e0caff0c5b813465ac18b9069a86827b494ecb9', NULL, 'student', 'RGA-TEST2', '', '', '2026-06-15 12:36:14');
INSERT INTO `portal_users` (`login_id`, `name`, `password_hash`, `plain_password`, `role`, `center_id`, `email`, `photo`, `created_at`) VALUES ('RGA-TEST2-ARJUN-02', 'Arjun Kumar', '4c09ce80c8f63dbc9d5299dfa7816fce7a74d1352ea029de33e8ea4baf49c1fd', NULL, 'student', 'RGA-TEST2', '', '', '2026-06-15 12:36:14');
INSERT INTO `portal_users` (`login_id`, `name`, `password_hash`, `plain_password`, `role`, `center_id`, `email`, `photo`, `created_at`) VALUES ('RGA-TEST2-PRIYA-01', 'Priya Sharma', 'd762645928f6aae2663ed01b485e38e066d3f3088371fc027a45ab72b3dd841c', NULL, 'student', 'RGA-TEST2', 'priya@example.com', '', '2026-06-15 12:36:14');
INSERT INTO `portal_users` (`login_id`, `name`, `password_hash`, `plain_password`, `role`, `center_id`, `email`, `photo`, `created_at`) VALUES ('RGA-NEW-HARSHA-01', 'harsha kumar', '4c09ce80c8f63dbc9d5299dfa7816fce7a74d1352ea029de33e8ea4baf49c1fd', NULL, 'student', 'RGA-NEW', '', '', '2026-06-15 12:50:37');
INSERT INTO `portal_users` (`login_id`, `name`, `password_hash`, `plain_password`, `role`, `center_id`, `email`, `photo`, `created_at`) VALUES ('RGA-NEW', 'NEw', '4c09ce80c8f63dbc9d5299dfa7816fce7a74d1352ea029de33e8ea4baf49c1fd', NULL, 'franchise', 'RGA-NEW', '', '', '2026-07-02 07:28:36');
INSERT INTO `portal_users` (`login_id`, `name`, `password_hash`, `plain_password`, `role`, `center_id`, `email`, `photo`, `created_at`) VALUES ('RGA-NEW-ETADA-01', 'etada', 'e2e6fe6535b4fdcb390bba8dc4cb0e3fc71cd2ece80129e31049c81b920ea40e', NULL, 'student', 'RGA-NEW', '', '', '2026-07-02 07:56:51');
INSERT INTO `portal_users` (`login_id`, `name`, `password_hash`, `plain_password`, `role`, `center_id`, `email`, `photo`, `created_at`) VALUES ('1', 'asdsa', '4c09ce80c8f63dbc9d5299dfa7816fce7a74d1352ea029de33e8ea4baf49c1fd', '123456', 'student', 'RGA-NEW', '', '', '2026-07-11 09:35:56');
INSERT INTO `portal_users` (`login_id`, `name`, `password_hash`, `plain_password`, `role`, `center_id`, `email`, `photo`, `created_at`) VALUES ('RGA-NEW-TESTKID-02', 'Testkid Kumar', '9c6c16d21d63839fdf458e5467adb9da038fef3d8daa524632f8d601ea595a7d', 'test123', 'student', 'RGA-NEW', '', '', '2026-07-11 09:49:31');
INSERT INTO `portal_users` (`login_id`, `name`, `password_hash`, `plain_password`, `role`, `center_id`, `email`, `photo`, `created_at`) VALUES ('RGA-NEW-TEST-02', 'test', '4c09ce80c8f63dbc9d5299dfa7816fce7a74d1352ea029de33e8ea4baf49c1fd', '123456', 'student', 'RGA-NEW', '', '', '2026-07-11 11:05:48');
INSERT INTO `portal_users` (`login_id`, `name`, `password_hash`, `plain_password`, `role`, `center_id`, `email`, `photo`, `created_at`) VALUES ('RGA-TEST', 'test', '881819685c8ee2f97edcb4521039c05e7e2e4293f556a54d521d48a10f369087', '123sadsa', 'franchise', 'RGA-TEST', '', '', '2026-07-11 11:29:28');
INSERT INTO `portal_users` (`login_id`, `name`, `password_hash`, `plain_password`, `role`, `center_id`, `email`, `photo`, `created_at`) VALUES ('BANGLORE', 'banglore', '4c09ce80c8f63dbc9d5299dfa7816fce7a74d1352ea029de33e8ea4baf49c1fd', '123456', 'franchise', 'BANGLORE', '', '', '2026-07-21 14:14:12');
INSERT INTO `portal_users` (`login_id`, `name`, `password_hash`, `plain_password`, `role`, `center_id`, `email`, `photo`, `created_at`) VALUES ('BANGLORE-ASDAS-01', 'asdas', '4c09ce80c8f63dbc9d5299dfa7816fce7a74d1352ea029de33e8ea4baf49c1fd', '123456', 'student', 'BANGLORE', '', '', '2026-07-21 14:15:00');
INSERT INTO `portal_users` (`login_id`, `name`, `password_hash`, `plain_password`, `role`, `center_id`, `email`, `photo`, `created_at`) VALUES ('TEST', 'test', '4c09ce80c8f63dbc9d5299dfa7816fce7a74d1352ea029de33e8ea4baf49c1fd', '123456', 'franchise', 'TEST', '', '', '2026-07-22 15:58:41');

-- Data: students (4 rows)
INSERT INTO `students` (`enrollment_no`, `name`, `center_id`, `level`, `status`, `join_date`, `dob`, `father_name`, `mother_contact`, `mobile`, `anniversary`, `photo`, `address`, `blood_group`, `gender`, `parent_name`, `parent_contact`, `email`, `notes`, `reg_no`, `created_at`) VALUES ('RGA-NEW-HARSHA-01', 'harsha kumar', 'RGA-NEW', 'Beginner', 'active', '2026-06-15', '2026-01-07', 'nithin kumar', 'pusha kumar', '6456456644', NULL, 'stu_1782289010051_2b7c3f60.png', 'sfsdfdsf', 'A+', 'Male', '', '', '', '', '', '2026-06-15 12:50:37');
INSERT INTO `students` (`enrollment_no`, `name`, `center_id`, `level`, `status`, `join_date`, `dob`, `father_name`, `mother_contact`, `mobile`, `anniversary`, `photo`, `address`, `blood_group`, `gender`, `parent_name`, `parent_contact`, `email`, `notes`, `reg_no`, `created_at`) VALUES ('RGA-NEW-ETADA-01', 'etada', 'RGA-NEW', 'Starter', 'active', '2026-07-02', '2026-07-02', 'asd', 'asd', '978978999', '2026-07-24', '', 'asdad', 'A+', 'Male', '', '', '', '', '', '2026-07-02 07:56:51');
INSERT INTO `students` (`enrollment_no`, `name`, `center_id`, `level`, `status`, `join_date`, `dob`, `father_name`, `mother_contact`, `mobile`, `anniversary`, `photo`, `address`, `blood_group`, `gender`, `parent_name`, `parent_contact`, `email`, `notes`, `reg_no`, `created_at`) VALUES ('RGA-NEW-TEST-02', 'test', 'RGA-NEW', 'Riser', 'active', '2026-07-11', '2025-06-07', 'test', 'tes', '6765675778', '2026-07-22', '', 'dasdas', 'AB+', 'Male', '', '', '', '', 'sadas', '2026-07-11 11:05:48');
INSERT INTO `students` (`enrollment_no`, `name`, `center_id`, `level`, `status`, `join_date`, `dob`, `father_name`, `mother_contact`, `mobile`, `anniversary`, `photo`, `address`, `blood_group`, `gender`, `parent_name`, `parent_contact`, `email`, `notes`, `reg_no`, `created_at`) VALUES ('BANGLORE-ASDAS-01', 'asdas', 'BANGLORE', 'Beginner', 'active', '2026-07-21', '2026-07-10', 'asda', 'asd', '4353453498', NULL, '', 'dsada', '', 'Female', '', '', '', '', 'asdas', '2026-07-21 14:15:00');

-- Data: student_reports (8 rows)
INSERT INTO `student_reports` (`enrollment_no`, `center_id`, `report_date`, `attendance`, `sw_direct_view`, `sw_indirect_view`, `sw_right_hand_writing`, `sw_left_hand_writing`, `number_drop`, `decimal_drop`, `pagework_type`, `book_a_page`, `book_b_page`, `hw_book_a_page`, `hw_book_b_page`, `activity`, `created_at`, `updated_at`) VALUES ('RGA-DEMO-ARJUN-01', 'RGA-DEMO', '2026-06-15', 'present', 15, 12, 18, 0, 250, 0, 'class', 5, 3, 0, 0, 'Speed exercise', '2026-06-15 12:27:22', NULL);
INSERT INTO `student_reports` (`enrollment_no`, `center_id`, `report_date`, `attendance`, `sw_direct_view`, `sw_indirect_view`, `sw_right_hand_writing`, `sw_left_hand_writing`, `number_drop`, `decimal_drop`, `pagework_type`, `book_a_page`, `book_b_page`, `hw_book_a_page`, `hw_book_b_page`, `activity`, `created_at`, `updated_at`) VALUES ('RGA-NEW-HARSHA-01', 'RGA-NEW', '2026-06-24', 'present', 0, 0, 0, 0, 0, 0, 'class', 0, 0, 0, 0, '', '2026-06-24 06:21:53', NULL);
INSERT INTO `student_reports` (`enrollment_no`, `center_id`, `report_date`, `attendance`, `sw_direct_view`, `sw_indirect_view`, `sw_right_hand_writing`, `sw_left_hand_writing`, `number_drop`, `decimal_drop`, `pagework_type`, `book_a_page`, `book_b_page`, `hw_book_a_page`, `hw_book_b_page`, `activity`, `created_at`, `updated_at`) VALUES ('RGA-NEW-TEST-02', 'RGA-NEW', '2026-07-11', 'present', 0, 0, 0, 0, 0, 0, 'class', 0, 0, 0, 0, '', '2026-07-11 12:20:39', NULL);
INSERT INTO `student_reports` (`enrollment_no`, `center_id`, `report_date`, `attendance`, `sw_direct_view`, `sw_indirect_view`, `sw_right_hand_writing`, `sw_left_hand_writing`, `number_drop`, `decimal_drop`, `pagework_type`, `book_a_page`, `book_b_page`, `hw_book_a_page`, `hw_book_b_page`, `activity`, `created_at`, `updated_at`) VALUES ('RGA-NEW-ETADA-01', 'RGA-NEW', '2026-07-11', 'present', 0, 0, 0, 0, 0, 0, 'class', 0, 0, 0, 0, '', '2026-07-11 12:20:39', NULL);
INSERT INTO `student_reports` (`enrollment_no`, `center_id`, `report_date`, `attendance`, `sw_direct_view`, `sw_indirect_view`, `sw_right_hand_writing`, `sw_left_hand_writing`, `number_drop`, `decimal_drop`, `pagework_type`, `book_a_page`, `book_b_page`, `hw_book_a_page`, `hw_book_b_page`, `activity`, `created_at`, `updated_at`) VALUES ('RGA-NEW-HARSHA-01', 'RGA-NEW', '2026-07-11', 'present', 0, 0, 0, 0, 0, 0, 'class', 0, 0, 0, 0, '', '2026-07-11 12:20:39', NULL);
INSERT INTO `student_reports` (`enrollment_no`, `center_id`, `report_date`, `attendance`, `sw_direct_view`, `sw_indirect_view`, `sw_right_hand_writing`, `sw_left_hand_writing`, `number_drop`, `decimal_drop`, `pagework_type`, `book_a_page`, `book_b_page`, `hw_book_a_page`, `hw_book_b_page`, `activity`, `created_at`, `updated_at`) VALUES ('RGA-NEW-TEST-02', 'RGA-NEW', '2026-07-21', 'absent', 0, 0, 0, 0, 0, 0, 'class', 0, 0, 0, 0, '', '2026-07-21 12:50:19', NULL);
INSERT INTO `student_reports` (`enrollment_no`, `center_id`, `report_date`, `attendance`, `sw_direct_view`, `sw_indirect_view`, `sw_right_hand_writing`, `sw_left_hand_writing`, `number_drop`, `decimal_drop`, `pagework_type`, `book_a_page`, `book_b_page`, `hw_book_a_page`, `hw_book_b_page`, `activity`, `created_at`, `updated_at`) VALUES ('RGA-NEW-ETADA-01', 'RGA-NEW', '2026-07-21', 'absent', 0, 0, 0, 0, 0, 0, 'class', 0, 0, 0, 0, '', '2026-07-21 12:50:19', NULL);
INSERT INTO `student_reports` (`enrollment_no`, `center_id`, `report_date`, `attendance`, `sw_direct_view`, `sw_indirect_view`, `sw_right_hand_writing`, `sw_left_hand_writing`, `number_drop`, `decimal_drop`, `pagework_type`, `book_a_page`, `book_b_page`, `hw_book_a_page`, `hw_book_b_page`, `activity`, `created_at`, `updated_at`) VALUES ('RGA-NEW-HARSHA-01', 'RGA-NEW', '2026-07-21', 'absent', 0, 0, 0, 0, 0, 0, 'class', 0, 0, 0, 0, '', '2026-07-21 12:50:19', NULL);

-- Data: news (3 rows)
INSERT INTO `news` (`title`, `category`, `news_date`, `summary`, `body`, `image`, `video`, `link_url`, `is_active`, `created_at`) VALUES ('sad', 'News', '2026-07-07', 'asdas', 'as', '/uploads/news/news_1783447868511_3025f7a5.jpeg', NULL, '', 1, '2026-07-07 18:11:08');
INSERT INTO `news` (`title`, `category`, `news_date`, `summary`, `body`, `image`, `video`, `link_url`, `is_active`, `created_at`) VALUES ('sadas', 'Update', '2026-07-07', 'd', 'ada', NULL, NULL, '', 1, '2026-07-07 18:12:25');
INSERT INTO `news` (`title`, `category`, `news_date`, `summary`, `body`, `image`, `video`, `link_url`, `is_active`, `created_at`) VALUES ('asd', 'News', '2026-07-07', '', 'Nettie Stevens (July 7, 1861 – May 4, 1912) was an American geneticist who discovered sex chromosomes, which later became known as the X and Y chromosomes. Using observations of insect chromosomes, Stevens discovered that, in some species, chromosomes are different between the sexes and when chromosome segregation occurs in sperm formation; this difference leads to outcomes of female versus male progeny. Her discovery was the first time that observable differences of chromosomes could be linked to an observable difference in phenotype or physical attributes (i.e., whether an individual is male or female). Stevens was one of the first American women to be recognized for her contribution to science. Most of her research was completed at Bryn Mawr College, where she expanded the fields of genetics, cytology, and embryology. This photograph of Stevens was taken in the 1900s.', '/uploads/news/news_1783447959010_ce8f2b0a.jpeg', NULL, '', 1, '2026-07-07 18:12:39');

-- Data: franchises (16 rows)
INSERT INTO `franchises` (`academy`, `head`, `area`, `city`, `photo`, `sort_order`) VALUES ('Thanuja Abacus Academy', 'Mrs. Thanuja K J', 'HSR Layout', 'Bengaluru', '/images/franchises/f-04-stephen.png', 0);
INSERT INTO `franchises` (`academy`, `head`, `area`, `city`, `photo`, `sort_order`) VALUES ('Tattva Academy', 'Mrs. Dhanalakshmi', 'Krishnarajapuram', 'Bengaluru', '/images/franchises/f-17-extra.png', 1);
INSERT INTO `franchises` (`academy`, `head`, `area`, `city`, `photo`, `sort_order`) VALUES ('Yana Academy', 'Mrs. Monisha T', 'Sahakar Nagar', 'Bengaluru', '/images/franchises/f-13-ganesh.png', 2);
INSERT INTO `franchises` (`academy`, `head`, `area`, `city`, `photo`, `sort_order`) VALUES ('Indian Abacus, Kalyan Nagar', 'Mr. Stephen', 'HRBR Layout', 'Bengaluru', '/images/franchises/f-14-pavithra.png', 3);
INSERT INTO `franchises` (`academy`, `head`, `area`, `city`, `photo`, `sort_order`) VALUES ('V J Educare', 'Mrs. Varalakshmi', 'Nijalingappa Layout', 'Davangere', '/images/franchises/f-05-varalakshmi.png', 4);
INSERT INTO `franchises` (`academy`, `head`, `area`, `city`, `photo`, `sort_order`) VALUES ('Indian Abacus Centre', 'Ms. Arshiya Kowser', 'Shivakumar Swamy Layout', 'Davangere', '/images/franchises/f-07-vidhyaa.png', 5);
INSERT INTO `franchises` (`academy`, `head`, `area`, `city`, `photo`, `sort_order`) VALUES ('Vidhyaa\'s Educational Academy', 'Mrs. Vidhyaa Venkat', 'Hoodi, Krishnarajapuram', 'Bengaluru', '/images/franchises/vidhyaa-venkat.png', 6);
INSERT INTO `franchises` (`academy`, `head`, `area`, `city`, `photo`, `sort_order`) VALUES ('Hems QA Learnings', 'Mr. V Chandrashekhar', 'Gayathri Nagar', 'Bengaluru', '/images/franchises/f-15-kishore.png', 7);
INSERT INTO `franchises` (`academy`, `head`, `area`, `city`, `photo`, `sort_order`) VALUES ('S U Educational Academy', 'Mrs. Afshan Anjum', 'Kaveri Nagar', 'Bengaluru', '/images/franchises/f-02-dhanalakshmi.png', 8);
INSERT INTO `franchises` (`academy`, `head`, `area`, `city`, `photo`, `sort_order`) VALUES ('Indian Abacus Centre', 'Mr. Srinivasa Gupta', 'New Town Yelahanka', 'Bengaluru', '/images/franchises/f-08-chandrashekhar.png', 9);
INSERT INTO `franchises` (`academy`, `head`, `area`, `city`, `photo`, `sort_order`) VALUES ('Indian Abacus Centre', 'Mrs. Shruthi M', 'B T M Layout', 'Bengaluru', '/images/franchises/f-09-afshan.png', 10);
INSERT INTO `franchises` (`academy`, `head`, `area`, `city`, `photo`, `sort_order`) VALUES ('Maverick Academy', 'Ms. Priya Merline', 'Bannerghatta', 'Bengaluru', '/images/franchises/f-03-monisha.png', 11);
INSERT INTO `franchises` (`academy`, `head`, `area`, `city`, `photo`, `sort_order`) VALUES ('Shri Govardhan Academy', 'Mr. Ganesh Rao J', 'Dinnur Main Road', 'Bengaluru', '/images/franchises/f-10-srinivasa.png', 12);
INSERT INTO `franchises` (`academy`, `head`, `area`, `city`, `photo`, `sort_order`) VALUES ('Purna Academy', 'Mrs. Pavithra K', 'M S Palya', 'Bengaluru', '/images/franchises/f-11-shruthi.png', 13);
INSERT INTO `franchises` (`academy`, `head`, `area`, `city`, `photo`, `sort_order`) VALUES ('Sanskriti Academy', 'Mr. Kishore A', 'Thindlu', 'Bengaluru', '/images/franchises/f-12-priya.png', 14);
INSERT INTO `franchises` (`academy`, `head`, `area`, `city`, `photo`, `sort_order`) VALUES ('Akshar EHPS', 'Mrs. Kavitha R', 'TC Layout', 'Davangere', '/images/franchises/f-01-thanuja.png', 15);

-- Data: portal_notifications (6 rows)
INSERT INTO `portal_notifications` (`id`, `scope`, `target_center_id`, `target_enrollment_no`, `title`, `message`, `sender_role`, `sender_id`, `created_at`) VALUES (1, 'center_students', 'RGA-DEMO', '', 'Welcome!', 'Portal is now live.', 'franchise', 'RGA-DEMO', '2026-06-15 12:27:22');
INSERT INTO `portal_notifications` (`id`, `scope`, `target_center_id`, `target_enrollment_no`, `title`, `message`, `sender_role`, `sender_id`, `created_at`) VALUES (2, 'all_students', '', '', 'Academy Update', 'New features launched', 'admin', 'admin', '2026-06-15 12:27:22');
INSERT INTO `portal_notifications` (`id`, `scope`, `target_center_id`, `target_enrollment_no`, `title`, `message`, `sender_role`, `sender_id`, `created_at`) VALUES (3, 'center_students', 'RGA-NEW', '', 'test', 'test', 'franchise', 'RGA-NEW', '2026-06-24 06:24:48');
INSERT INTO `portal_notifications` (`id`, `scope`, `target_center_id`, `target_enrollment_no`, `title`, `message`, `sender_role`, `sender_id`, `created_at`) VALUES (4, 'center_students', 'RGA-NEW', '', 'test2', 'test', 'franchise', 'RGA-NEW', '2026-06-24 07:24:30');
INSERT INTO `portal_notifications` (`id`, `scope`, `target_center_id`, `target_enrollment_no`, `title`, `message`, `sender_role`, `sender_id`, `created_at`) VALUES (5, 'center_students', 'RGA-NEW', '', 'test', 'test', 'franchise', 'RGA-NEW', '2026-06-24 07:59:53');
INSERT INTO `portal_notifications` (`id`, `scope`, `target_center_id`, `target_enrollment_no`, `title`, `message`, `sender_role`, `sender_id`, `created_at`) VALUES (6, 'student', 'RGA-NEW', 'RGA-NEW-HARSHA-01', 'asda', 'sad', 'franchise', 'RGA-NEW', '2026-06-24 08:26:24');

-- Data: notification_reads (6 rows)
INSERT INTO `notification_reads` (`notification_id`, `login_id`) VALUES (2, 'RGA-TEST2-ARJUN-02');
INSERT INTO `notification_reads` (`notification_id`, `login_id`) VALUES (2, 'RGA-NEW-HARSHA-01');
INSERT INTO `notification_reads` (`notification_id`, `login_id`) VALUES (3, 'RGA-NEW-HARSHA-01');
INSERT INTO `notification_reads` (`notification_id`, `login_id`) VALUES (4, 'RGA-NEW-HARSHA-01');
INSERT INTO `notification_reads` (`notification_id`, `login_id`) VALUES (5, 'RGA-NEW-HARSHA-01');
INSERT INTO `notification_reads` (`notification_id`, `login_id`) VALUES (6, 'RGA-NEW-HARSHA-01');

-- Data: portal_audit_log (63 rows)
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('center_deleted', 'admin', 'admin', '', 'Demo Academy (RGA-DEMO)', 'Deleted by admin', '', '2026-06-24 07:58:42');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('center_deleted', 'admin', 'admin', '', 'Test Academy (RGA-TEST)', 'Deleted by admin', '', '2026-06-24 07:58:50');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('center_deleted', 'admin', 'admin', '', 'Test Academy (RGA-TEST2)', 'Deleted by admin', '', '2026-06-24 07:58:52');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('center_deleted', 'admin', 'admin', '', 'new (RGA-NEW)', 'Deleted by admin', '', '2026-06-24 07:58:53');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('center_deleted', 'admin', 'admin', '', 'Verify Academy (RGA-VERIFY)', 'Deleted by admin', '', '2026-06-24 07:58:54');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('notification_sent', 'RGA-NEW', 'franchise', '', '"test"', 'Scope: center_students, Center: RGA-NEW', '', '2026-06-24 07:59:53');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('report_submitted', 'RGA-NEW', 'franchise', '', 'RGA-NEW-HARSHA-01 (2026-06-24)', 'Attendance: present, Center: RGA-NEW', '', '2026-06-24 08:00:42');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('report_submitted', 'RGA-NEW', 'franchise', '', 'RGA-NEW-HARSHA-01 (2026-06-24)', 'Attendance: present, Center: RGA-NEW', '', '2026-06-24 08:01:15');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('report_updated', 'RGA-NEW', 'franchise', '', 'RGA-NEW-HARSHA-01 (2026-06-24)', 'Attendance: present', '', '2026-06-24 08:01:36');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('student_profile_updated', 'RGA-NEW-HARSHA-01', 'student', '', 'harsha kumar (RGA-NEW-HARSHA-01)', 'Profile photo updated', '', '2026-06-24 08:16:50');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('report_submitted', 'RGA-NEW', 'franchise', '', 'RGA-NEW-HARSHA-01 (2026-06-24)', 'Attendance: absent, Center: RGA-NEW', '', '2026-06-24 08:24:40');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('notification_sent', 'RGA-NEW', 'franchise', '', '"asda"', 'Scope: student, Center: RGA-NEW', '', '2026-06-24 08:26:24');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('student_deleted', 'admin', 'admin', '', 'Priya Sharma (RGA-DEMO-PRIYA-01)', 'Center: RGA-DEMO', '', '2026-06-24 08:38:07');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('student_deleted', 'admin', 'admin', '', 'Arjun Kumar (RGA-DEMO-ARJUN-01)', 'Center: RGA-DEMO', '', '2026-06-24 08:38:09');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('student_deleted', 'admin', 'admin', '', 'Arjun Kumar (RGA-TEST-ARJUN-01)', 'Center: RGA-TEST', '', '2026-06-24 08:38:11');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('login', 'RGA-NEW-HARSHA-01', 'student', '', 'harsha kumar (RGA-NEW-HARSHA-01)', 'Role: student', '', '2026-07-02 07:20:39');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('center_pw_reset', 'admin', 'admin', '', 'HSR Layout (RGA-HSR)', 'Password reset by admin', '', '2026-07-02 07:28:18');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('center_created', 'admin', 'admin', '', 'NEw (RGA-NEW)', 'Email: —', '', '2026-07-02 07:28:36');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('login', 'RGA-NEW', 'franchise', '', 'NEw (RGA-NEW)', 'Role: franchise', '', '2026-07-02 07:28:43');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('student_created', 'RGA-NEW', 'franchise', '', 'etada (RGA-NEW-ETADA-01)', 'Level: Starter, Center: RGA-NEW', '', '2026-07-02 07:56:51');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('login', 'RGA-NEW', 'franchise', '', 'NEw (RGA-NEW)', 'Role: franchise', '', '2026-07-02 08:07:39');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('login', 'RGA-NEW', 'franchise', '', 'NEw (RGA-NEW)', 'Role: franchise', '', '2026-07-11 09:34:31');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('student_created', 'RGA-NEW', 'admin', '', 'asdsa (1)', 'Level: Racer, Center: RGA-NEW', '', '2026-07-11 09:35:56');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('login', 'RGA-NEW-HARSHA-01', 'student', '', 'harsha kumar (RGA-NEW-HARSHA-01)', 'Role: student', '', '2026-07-11 09:37:44');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('student_created', 'RGA-NEW', 'admin', '', 'Testkid Kumar (RGA-NEW-TESTKID-02)', 'Level: Beginner, Center: RGA-NEW', '', '2026-07-11 09:49:31');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('student_deleted', 'admin', 'admin', '', 'Testkid Kumar (RGA-NEW-TESTKID-02)', 'Center: RGA-NEW', '', '2026-07-11 09:49:31');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('report_deleted', 'admin', 'admin', '', 'RGA-NEW-HARSHA-01 (2026-06-24)', 'Center: RGA-NEW', '', '2026-07-11 09:55:32');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('report_deleted', 'admin', 'admin', '', 'RGA-NEW-HARSHA-01 (2026-06-24)', 'Center: RGA-NEW', '', '2026-07-11 09:55:33');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('report_deleted', 'admin', 'admin', '', 'RGA-NEW-HARSHA-01 (2026-06-24)', 'Center: RGA-NEW', '', '2026-07-11 09:55:35');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('student_deleted', 'admin', 'admin', '', 'asdsa (1)', 'Center: RGA-NEW', '', '2026-07-11 10:41:57');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('login', 'RGA-NEW-HARSHA-01', 'student', '', 'harsha kumar (RGA-NEW-HARSHA-01)', 'Role: student', '', '2026-07-11 10:42:28');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('student_created', 'RGA-NEW', 'admin', '', 'test (RGA-NEW-TEST-02)', 'Level: Riser, Center: RGA-NEW', '', '2026-07-11 11:05:48');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('login', 'RGA-NEW', 'franchise', '', 'NEw (RGA-NEW)', 'Role: franchise', '', '2026-07-11 11:16:27');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('center_pw_reset', 'admin', 'admin', '', 'Arjun Kumar (RGA-TEST-ARJUN-01)', 'Password reset by admin', '', '2026-07-11 11:27:44');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('center_created', 'admin', 'admin', '', 'test (RGA-TEST)', 'Email: —', '', '2026-07-11 11:29:28');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('center_pw_reset', 'admin', 'admin', '', 'NEw (RGA-NEW)', 'Password reset by admin', '', '2026-07-11 11:39:55');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('login', 'RGA-NEW', 'franchise', '', 'NEw (RGA-NEW)', 'Role: franchise', '', '2026-07-11 11:40:40');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('login', 'RGA-TEST', 'franchise', '', 'test (RGA-TEST)', 'Role: franchise', '', '2026-07-11 12:18:09');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('report_submitted', 'RGA-TEST', 'franchise', '', 'Bulk attendance (2026-07-11)', '0 marked, 2 skipped', '', '2026-07-11 12:18:09');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('report_submitted', 'RGA-TEST', 'franchise', '', 'Bulk attendance (2026-07-11)', '0 marked, 1 skipped', '', '2026-07-11 12:18:09');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('report_submitted', 'RGA-NEW', 'franchise', '', 'Bulk attendance (2026-07-11)', '3 marked, 0 skipped', '', '2026-07-11 12:20:39');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('student_updated', 'admin', 'admin', '', 'harsha kumar (RGA-NEW-HARSHA-01)', 'Level: "Beginner"→"Starter"', '', '2026-07-11 12:28:37');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('student_updated', 'admin', 'admin', '', 'harsha kumar (RGA-NEW-HARSHA-01)', 'Level: "Starter"→"Beginner"', '', '2026-07-11 12:28:46');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('report_submitted', 'RGA-NEW', 'admin', '', 'RGA-NEW-HARSHA-01 (2026-07-09)', 'Attendance: present | DV: 0 | IV: 0 | R-Hand: 7 | L-Hand: 0 | CW: A0/B0 | HW: A0/B0', '', '2026-07-11 12:30:54');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('report_submitted', 'RGA-NEW', 'admin', '', 'Bulk (2020-01-15)', '2 report(s) submitted: RGA-NEW-HARSHA-01, RGA-NEW-ETADA-01', '', '2026-07-21 12:31:31');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('report_submitted', 'RGA-NEW', 'admin', '', 'Bulk (2020-01-16)', '1 report(s) submitted: RGA-NEW-HARSHA-01 | 2 failed', '', '2026-07-21 12:33:28');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('login', 'RGA-NEW', 'franchise', '', 'NEw (RGA-NEW)', 'Role: franchise', '', '2026-07-21 12:48:16');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('report_submitted', 'RGA-NEW', 'franchise', '', 'Bulk (2026-07-21)', '3 report(s) submitted: RGA-NEW-TEST-02, RGA-NEW-ETADA-01, RGA-NEW-HARSHA-01', '', '2026-07-21 12:50:19');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('login', 'RGA-NEW-TEST-02', 'student', '', 'test (RGA-NEW-TEST-02)', 'Role: student', '', '2026-07-21 13:10:15');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('center_created', 'admin', 'admin', '', 'Test Center (TEST)', 'Email: —', '', '2026-07-21 13:15:17');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('login', 'TEST', 'franchise', '', 'Test Center (TEST)', 'Role: franchise', '', '2026-07-21 13:15:34');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('center_profile_updated', 'TEST', 'franchise', '', 'TEST', 'Profile photo updated', '', '2026-07-21 13:15:34');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('center_profile_updated', 'TEST', 'franchise', '', 'TEST', 'Profile photo removed', '', '2026-07-21 13:15:34');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('student_created', 'TEST', 'franchise', '', 'Blood Test (TEST-BLOOD-01)', 'Level: Beginner, Center: TEST', '', '2026-07-21 13:15:34');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('center_deleted', 'admin', 'admin', '', 'Test Center (TEST)', 'Center and all of its students removed by admin', '', '2026-07-21 13:15:40');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('center_created', 'admin', 'admin', '', 'Ztest Center (ZTEST)', 'Email: —', '', '2026-07-21 13:17:24');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('login', 'ZTEST', 'franchise', '', 'Ztest Center (ZTEST)', 'Role: franchise', '', '2026-07-21 13:17:24');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('center_profile_updated', 'ZTEST', 'franchise', '', 'ZTEST', 'Profile photo updated', '', '2026-07-21 13:17:24');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('center_deleted', 'admin', 'admin', '', 'Ztest Center (ZTEST)', 'Center and all of its students removed by admin', '', '2026-07-21 13:17:24');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('student_profile_updated', 'RGA-NEW-TEST-02', 'student', '', 'test (RGA-NEW-TEST-02)', 'No changes', '', '2026-07-21 13:40:38');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('center_created', 'admin', 'admin', '', 'banglore (BANGLORE)', 'Email: —', '', '2026-07-21 14:14:12');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('student_created', 'BANGLORE', 'admin', '', 'asdas (BANGLORE-ASDAS-01)', 'Level: Beginner, Center: BANGLORE', '', '2026-07-21 14:15:00');
INSERT INTO `portal_audit_log` (`action`, `actor_id`, `actor_role`, `actor_name`, `target`, `detail`, `changes`, `created_at`) VALUES ('center_created', 'admin', 'admin', '', 'test (TEST)', 'Email: —', '', '2026-07-22 15:58:41');

-- Data: featured_videos (6 rows)
INSERT INTO `featured_videos` (`youtube_id`, `title`, `level`, `sort_order`) VALUES ('B4ppDOLLSM0', 'Abacus Foundation — Getting Started', 'Beginner', 1);
INSERT INTO `featured_videos` (`youtube_id`, `title`, `level`, `sort_order`) VALUES ('4U7qjnY72gw', 'Mental Arithmetic — Speed Addition Techniques', 'Intermediate', 2);
INSERT INTO `featured_videos` (`youtube_id`, `title`, `level`, `sort_order`) VALUES ('HaycltqYvYM', 'Advanced Bead Calculation Mastery', 'Advanced', 3);
INSERT INTO `featured_videos` (`youtube_id`, `title`, `level`, `sort_order`) VALUES ('CBi_ad7mAvo', 'Vedic Mathematics Shortcuts for Kids', 'Vedic Math', 4);
INSERT INTO `featured_videos` (`youtube_id`, `title`, `level`, `sort_order`) VALUES ('VzCiRwcAAvI', 'Concentration & Visualization Exercises', 'Tips & Tricks', 5);
INSERT INTO `featured_videos` (`youtube_id`, `title`, `level`, `sort_order`) VALUES ('AuWd3YNqSu8', 'Speed Writing & Number Recognition Practice', 'Beginner', 6);

SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================
--  DONE — schema + all data imported.
-- ============================================================
