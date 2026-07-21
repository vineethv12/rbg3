-- ============================================================
--  Rabbi Global Academy — Local Database Setup
--  1. Open phpMyAdmin → http://localhost/phpmyadmin
--  2. Create a database named:  rabbi_academy  (utf8mb4_general_ci)
--  3. Click the database → SQL tab → paste this whole file → Go
-- ============================================================

-- 1. Enquiries (contact form submissions)
CREATE TABLE IF NOT EXISTS enquiries (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  name         VARCHAR(255) NOT NULL,
  phone        VARCHAR(30)  NOT NULL,
  email        VARCHAR(255) DEFAULT '',
  city         VARCHAR(100) DEFAULT '',
  program      VARCHAR(100) DEFAULT '',
  message      TEXT         DEFAULT '',
  source       VARCHAR(50)  DEFAULT 'website',
  status       ENUM('new','contacted','resolved') NOT NULL DEFAULT 'new',
  submitted_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Gallery images
CREATE TABLE IF NOT EXISTS gallery_images (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  year         SMALLINT     DEFAULT NULL,
  caption      VARCHAR(255) DEFAULT '',
  category     VARCHAR(100) DEFAULT 'General',
  display_type ENUM('year','category') NOT NULL DEFAULT 'year',
  media_type   ENUM('image','video')   NOT NULL DEFAULT 'image',
  filename     VARCHAR(255) NOT NULL,
  uploaded_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Events
CREATE TABLE IF NOT EXISTS events (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  event_date     DATE         DEFAULT NULL,
  month          VARCHAR(20)  DEFAULT '',
  day            VARCHAR(5)   DEFAULT '',
  date_range     VARCHAR(100) DEFAULT '',
  badge          VARCHAR(50)  DEFAULT '',
  status_label   VARCHAR(50)  DEFAULT 'Coming Soon',
  status_type    ENUM('open','soon','early','closed') NOT NULL DEFAULT 'soon',
  title          VARCHAR(255) DEFAULT 'Rabbi Global Academy',
  subtitle       VARCHAR(255) NOT NULL,
  description    TEXT         DEFAULT '',
  venue          VARCHAR(255) DEFAULT '',
  format         VARCHAR(100) DEFAULT '',
  participants   VARCHAR(100) DEFAULT '',
  register_url   VARCHAR(500) DEFAULT '',
  register_label VARCHAR(100) DEFAULT 'Register Now',
  brochure_url   VARCHAR(500) DEFAULT '',
  deadline       VARCHAR(100) DEFAULT '',
  is_active      TINYINT(1)   NOT NULL DEFAULT 1,
  created_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. Home page images (hero cards + home gallery slider)
CREATE TABLE IF NOT EXISTS home_images (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  section     ENUM('hero','gallery') NOT NULL DEFAULT 'gallery',
  filename    VARCHAR(255) NOT NULL,
  caption     VARCHAR(255) DEFAULT '',
  sort_order  INT          NOT NULL DEFAULT 0,
  uploaded_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. Password reset tokens
CREATE TABLE IF NOT EXISTS password_reset_tokens (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  token      VARCHAR(64)  NOT NULL UNIQUE,
  email      VARCHAR(255) NOT NULL,
  expires_at DATETIME     NOT NULL,
  used       TINYINT(1)   NOT NULL DEFAULT 0,
  created_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
