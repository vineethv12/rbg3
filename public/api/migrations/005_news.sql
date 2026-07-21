-- Migration 005: news / updates / stories
-- Run once against your Hostinger MySQL database via phpMyAdmin or hPanel SQL tool.
-- Powers the "Latest News & Updates" section on the home page and the News manager in /admin.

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
