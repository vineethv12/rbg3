<?php
define('DB_HOST', 'localhost');
define('DB_NAME', 'rabbi_local');       // your local DB name
define('DB_USER', 'root');                // XAMPP default
define('DB_PASS', '');                    // XAMPP default (empty)

define('ADMIN_PASSWORD', 'Rabbi333#');    // change to whatever you want
define('ADMIN_EMAIL',    'indianabacusblr@gmail.com'); // change to your email

define('UPLOAD_DIR', __DIR__ . '/uploads/gallery/');
define('UPLOAD_URL', '/uploads/gallery/');
define('ALLOWED_TYPES', ['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
define('MAX_FILE_SIZE', 10 * 1024 * 1024);