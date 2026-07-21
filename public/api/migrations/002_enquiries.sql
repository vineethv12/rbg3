-- Migration 002: enquiries
-- Run once against your Hostinger MySQL database via phpMyAdmin or hPanel SQL tool.
-- This table stores all contact/enroll form submissions so no lead is ever lost.

CREATE TABLE IF NOT EXISTS enquiries (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    name         VARCHAR(255)  NOT NULL,
    phone        VARCHAR(50)   NOT NULL,
    email        VARCHAR(255)  NOT NULL DEFAULT '',
    city         VARCHAR(100)  NOT NULL DEFAULT '',
    program      VARCHAR(50)   NOT NULL DEFAULT '',
    message      TEXT          NOT NULL DEFAULT '',
    source       VARCHAR(100)  NOT NULL DEFAULT 'website',
    status       ENUM('new','contacted','resolved') NOT NULL DEFAULT 'new',
    submitted_at DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_status       (status),
    INDEX idx_program      (program),
    INDEX idx_submitted_at (submitted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
