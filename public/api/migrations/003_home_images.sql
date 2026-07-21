CREATE TABLE IF NOT EXISTS home_images (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  section     ENUM('hero', 'gallery') NOT NULL,
  filename    VARCHAR(255) NOT NULL,
  caption     VARCHAR(255) DEFAULT '',
  sort_order  INT DEFAULT 0,
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
