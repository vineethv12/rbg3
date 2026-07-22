<?php
/**
 * Franchise self profile — view / update own center photo.
 * GET  → { login_id, name, email, photo }
 * POST (multipart) → photo file OR remove_photo=1
 */
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { exit(0); }

require_once __DIR__ . '/../config.php';
require_once __DIR__ . '/portal_middleware.php';
require_once __DIR__ . '/portal_audit_helper.php';

$claims = portal_require_auth('franchise');
$pdo    = portal_db();
$method = $_SERVER['REQUEST_METHOD'];

// Ensure photo column exists (upgrade older databases automatically)
try { $pdo->exec("ALTER TABLE portal_users ADD COLUMN `photo` VARCHAR(255) NOT NULL DEFAULT '' AFTER `email`"); } catch (Throwable $e) {}

if ($method === 'GET') {
    $stmt = $pdo->prepare("SELECT login_id, name, email, photo FROM portal_users WHERE login_id = ?");
    $stmt->execute([$claims['login_id']]);
    $u = $stmt->fetch();
    if (!$u) { http_response_code(404); echo json_encode(['error' => 'User not found']); exit; }
    echo json_encode([
        'login_id' => $u['login_id'],
        'name'     => $u['name'],
        'email'    => $u['email'] ?? '',
        'photo'    => $u['photo'] ?? '',
    ]);
    exit;
}

if ($method === 'POST') {
    $remove = (string)($_POST['remove_photo'] ?? '') === '1';
    $photo  = null;

    if (isset($_FILES['photo']) && $_FILES['photo']['error'] === UPLOAD_ERR_OK) {
        $ext = strtolower(pathinfo($_FILES['photo']['name'], PATHINFO_EXTENSION));
        if (!in_array($ext, ['jpg', 'jpeg', 'png', 'webp', 'gif'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Invalid photo type (jpg, png, webp, gif only)']);
            exit;
        }
        $dir = __DIR__ . '/../uploads/centers/';
        if (!is_dir($dir)) @mkdir($dir, 0755, true);
        $fname = 'center_' . time() . '_' . bin2hex(random_bytes(4)) . '.' . $ext;
        if (!move_uploaded_file($_FILES['photo']['tmp_name'], $dir . $fname)) {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to save photo']);
            exit;
        }
        $photo = '/uploads/centers/' . $fname;
    } elseif ($remove) {
        $photo = '';
    } else {
        http_response_code(400);
        echo json_encode(['error' => 'No photo provided']);
        exit;
    }

    $stmt = $pdo->prepare("UPDATE portal_users SET photo = ? WHERE login_id = ?");
    $stmt->execute([$photo, $claims['login_id']]);

    _portal_audit_write($pdo, 'center_profile_updated', $claims['login_id'], 'franchise',
        $claims['login_id'], $photo === '' ? 'Profile photo removed' : 'Profile photo updated',
        $claims['name'] ?? $claims['login_id']);

    echo json_encode(['success' => true, 'photo' => $photo]);
    exit;
}

http_response_code(405);
echo json_encode(['error' => 'Method not allowed']);
