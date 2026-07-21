-- ── Rabbi Global Academy — Student Portal Schema ─────────────────────────────
-- Run this ONCE in Hostinger hPanel → phpMyAdmin (select your database → SQL tab).
-- Safe to run on a fresh database. If your `portal_users` / `students` tables
-- already exist, the CREATE IF NOT EXISTS lines are skipped — in that case ALSO
-- run the "ALTER existing students table" block near the bottom.

-- ── Login accounts (franchise + student) ─────────────────────────────────────
CREATE TABLE IF NOT EXISTS portal_users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  login_id      VARCHAR(100) NOT NULL,
  name          VARCHAR(255) NOT NULL DEFAULT '',
  password_hash VARCHAR(255) NOT NULL,
  role          ENUM('franchise','student') NOT NULL DEFAULT 'student',
  center_id     VARCHAR(100) NOT NULL DEFAULT '',
  email         VARCHAR(255) NULL,
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_login (login_id),
  INDEX idx_role   (role),
  INDEX idx_center (center_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Students (full enrollment record) ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS students (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  enrollment_no  VARCHAR(50)  NOT NULL,
  name           VARCHAR(255) NOT NULL,
  center_id      VARCHAR(100) NOT NULL DEFAULT '',
  level          VARCHAR(50)  NOT NULL DEFAULT 'Beginner',
  status         VARCHAR(20)  NOT NULL DEFAULT 'active',
  join_date      DATE         NULL DEFAULT NULL,
  dob            DATE         NULL DEFAULT NULL,
  father_name    VARCHAR(255) NOT NULL DEFAULT '',
  mother_contact VARCHAR(30)  NOT NULL DEFAULT '',
  mobile         VARCHAR(30)  NOT NULL DEFAULT '',
  anniversary    DATE         NULL DEFAULT NULL,
  photo          VARCHAR(255) NOT NULL DEFAULT '',
  address        VARCHAR(500) NOT NULL DEFAULT '',
  blood_group    VARCHAR(10)  NOT NULL DEFAULT '',
  gender         VARCHAR(20)  NOT NULL DEFAULT '',
  parent_name    VARCHAR(255) NOT NULL DEFAULT '',
  parent_contact VARCHAR(30)  NOT NULL DEFAULT '',
  email          VARCHAR(255) NULL,
  notes          TEXT         NULL,
  created_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_enrollment (enrollment_no),
  INDEX idx_center (center_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Progress reports (per student, per session/date) ─────────────────────────
CREATE TABLE IF NOT EXISTS student_reports (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  enrollment_no    VARCHAR(50)  NOT NULL,
  center_id        VARCHAR(100) NOT NULL DEFAULT '',
  report_date      DATE         NOT NULL,
  attendance       ENUM('present','absent') NOT NULL DEFAULT 'present',
  sw_direct_view        TINYINT      NOT NULL DEFAULT 0,
  sw_indirect_view      TINYINT      NOT NULL DEFAULT 0,
  sw_right_hand_writing TINYINT      NOT NULL DEFAULT 0,
  sw_left_hand_writing  TINYINT      NOT NULL DEFAULT 0,
  number_drop      INT          NOT NULL DEFAULT 0,
  decimal_drop     INT          NOT NULL DEFAULT 0,
  pagework_type    ENUM('class','homework') NOT NULL DEFAULT 'class',
  book_a_page      INT          NOT NULL DEFAULT 0,
  book_b_page      INT          NOT NULL DEFAULT 0,
  activity         TEXT         NULL,
  created_at       TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_enrollment (enrollment_no),
  INDEX idx_center     (center_id),
  INDEX idx_date       (report_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Learning videos (auto-deleted 3 days after upload) ───────────────────────
CREATE TABLE IF NOT EXISTS learning_videos (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  center_id   VARCHAR(100) NOT NULL DEFAULT '',
  title       VARCHAR(255) NOT NULL DEFAULT '',
  filename    VARCHAR(255) NOT NULL,
  uploaded_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  expires_at  DATETIME     NOT NULL,
  INDEX idx_center  (center_id),
  INDEX idx_expires (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- video ↔ student mapping (which students can see a video)
CREATE TABLE IF NOT EXISTS learning_video_students (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  video_id      INT         NOT NULL,
  enrollment_no VARCHAR(50) NOT NULL,
  INDEX idx_video      (video_id),
  INDEX idx_enrollment (enrollment_no)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Notifications (admin → centers/students, center → its students) ──────────
CREATE TABLE IF NOT EXISTS portal_notifications (
  id                   INT AUTO_INCREMENT PRIMARY KEY,
  scope                ENUM('all_centers','all_students','center_students','student') NOT NULL,
  target_center_id     VARCHAR(100) NOT NULL DEFAULT '',
  target_enrollment_no VARCHAR(50)  NOT NULL DEFAULT '',
  title                VARCHAR(255) NOT NULL DEFAULT '',
  message              TEXT         NOT NULL,
  sender_role          ENUM('admin','franchise') NOT NULL DEFAULT 'admin',
  sender_id            VARCHAR(100) NOT NULL DEFAULT '',
  created_at           TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_scope      (scope),
  INDEX idx_center     (target_center_id),
  INDEX idx_enrollment (target_enrollment_no)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- per-user read receipts
CREATE TABLE IF NOT EXISTS notification_reads (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  notification_id INT          NOT NULL,
  login_id        VARCHAR(100) NOT NULL,
  read_at         TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_read (notification_id, login_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── ALTER existing students table (run ONLY if `students` already existed) ────
-- If you got "table already exists" above, your students table is missing the new
-- columns. Run the block below ONCE. If a column already exists, MySQL will warn
-- for that line only — ignore those specific warnings.
--
-- ALTER TABLE students
--   ADD COLUMN father_name    VARCHAR(255) NOT NULL DEFAULT '' AFTER dob,
--   ADD COLUMN mother_contact VARCHAR(30)  NOT NULL DEFAULT '' AFTER father_name,
--   ADD COLUMN mobile         VARCHAR(30)  NOT NULL DEFAULT '' AFTER mother_contact,
--   ADD COLUMN anniversary    DATE         NULL DEFAULT NULL   AFTER mobile,
--   ADD COLUMN photo          VARCHAR(255) NOT NULL DEFAULT '' AFTER anniversary,
--   ADD COLUMN address        VARCHAR(500) NOT NULL DEFAULT '' AFTER photo,
--   ADD COLUMN blood_group    VARCHAR(10)  NOT NULL DEFAULT '' AFTER address,
--   ADD COLUMN gender         VARCHAR(20)  NOT NULL DEFAULT '' AFTER blood_group;
