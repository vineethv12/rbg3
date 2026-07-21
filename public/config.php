<?php
// Suppress PHP warnings/notices from leaking into JSON API responses
error_reporting(0);
ini_set('display_errors', '0');
ini_set('display_startup_errors', '0');

// ── Rabbi Global Academy — Hostinger Production Config ────────────────────────
// EDIT THESE VALUES to match your Hostinger database credentials.
// Find them in hPanel → Hosting → Manage → Databases → MySQL Databases.

define('DB_HOST', 'localhost');
define('DB_NAME', 'your_database_name');   // e.g. u123456789_rabbi
define('DB_USER', 'your_database_user');   // e.g. u123456789_admin
define('DB_PASS', 'your_database_password');

// Admin password for the /admin panel — change this to something strong!
define('ADMIN_PASSWORD', 'Rabbi333#');

define('ADMIN_EMAIL', 'indianabacusblr@gmail.com');

// Gallery upload paths
define('UPLOAD_DIR', __DIR__ . '/uploads/gallery/');
define('UPLOAD_URL', '/uploads/gallery/');

// Max file size for gallery images (videos handled separately in upload.php)
define('MAX_FILE_SIZE', 40 * 1024 * 1024); // 40 MB

define('ALLOWED_TYPES', ['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
