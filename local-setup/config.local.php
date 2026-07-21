<?php
// ── LOCAL DEVELOPMENT config (XAMPP) ─────────────────────────────────────────
// 1. Copy this file to:  public/config.php  (overwrite the existing one)
// 2. Change ADMIN_PASSWORD and ADMIN_EMAIL to whatever you want
// ─────────────────────────────────────────────────────────────────────────────

// Database — XAMPP defaults
define('DB_HOST', 'localhost');
define('DB_NAME', 'rabbi_academy');   // must match the DB you created in phpMyAdmin
define('DB_USER', 'root');            // XAMPP default
define('DB_PASS', '');                // XAMPP default (blank)

// Admin login credentials for /admin
define('ADMIN_PASSWORD', 'Admin@123');        // change this
define('ADMIN_EMAIL',    'indianabacusblr@gmail.com);   // change this

// Upload directories
define('UPLOAD_DIR', __DIR__ . '/uploads/gallery/');
define('UPLOAD_URL', '/uploads/gallery/');

// File upload limits
define('ALLOWED_TYPES', ['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
define('MAX_FILE_SIZE', 10 * 1024 * 1024); // 10 MB
