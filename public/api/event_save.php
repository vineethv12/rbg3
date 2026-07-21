<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: X-Admin-Password, Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { exit(0); }

require_once __DIR__ . '/../config.php';

$password = $_SERVER['HTTP_X_ADMIN_PASSWORD'] ?? '';
if ($password !== ADMIN_PASSWORD) {
    http_response_code(401);
    echo json_encode(['error' => 'Unauthorized']);
    exit;
}

$body = json_decode(file_get_contents('php://input'), true);
if (!$body) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON body']);
    exit;
}

$id            = isset($body['id'])             ? (int)$body['id']             : 0;
$eventDate     = trim($body['event_date']    ?? '');
$month         = trim($body['month']         ?? '');
$day           = trim($body['day']           ?? '');
$dateRange     = trim($body['date_range']    ?? '');
$badge         = trim($body['badge']         ?? '');
$statusLabel   = trim($body['status_label']  ?? 'Coming Soon');
$statusType    = in_array($body['status_type'] ?? '', ['open','soon','early','closed'])
                   ? $body['status_type'] : 'soon';
$title         = trim($body['title']         ?? 'Rabbi Global Academy');
$subtitle      = trim($body['subtitle']      ?? '');
$description   = trim($body['description']   ?? '');
$venue         = trim($body['venue']         ?? '');
$format        = trim($body['format']        ?? '');
$participants  = trim($body['participants']  ?? '');
$registerUrl   = trim($body['register_url']  ?? '');
$registerLabel = trim($body['register_label']?? 'Register Now');
$brochureUrl   = trim($body['brochure_url']  ?? '');
$deadline      = trim($body['deadline']      ?? '');
$isActive      = isset($body['is_active'])   ? ($body['is_active'] ? 1 : 0) : 1;

if ($eventDate && (!$month || !$day)) {
    $d     = new DateTime($eventDate);
    $month = $month ?: $d->format('F');
    $day   = $day   ?: $d->format('j');
}

$eventDateVal = $eventDate !== '' ? $eventDate : null;

if ($subtitle === '' || $description === '') {
    http_response_code(400);
    echo json_encode(['error' => 'Subtitle and description are required']);
    exit;
}

try {
    $pdo = new PDO(
        "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    if ($id > 0) {
        $stmt = $pdo->prepare(
            "UPDATE events SET
               event_date=?, month=?, day=?, date_range=?, badge=?,
               status_label=?, status_type=?, title=?, subtitle=?, description=?,
               venue=?, format=?, participants=?,
               register_url=?, register_label=?, brochure_url=?, deadline=?, is_active=?
             WHERE id=?"
        );
        $stmt->execute([
            $eventDateVal, $month, $day, $dateRange, $badge,
            $statusLabel, $statusType, $title, $subtitle, $description,
            $venue, $format, $participants,
            $registerUrl, $registerLabel, $brochureUrl, $deadline, $isActive,
            $id
        ]);
        echo json_encode(['success' => true, 'id' => $id, 'action' => 'updated']);
    } else {
        $stmt = $pdo->prepare(
            "INSERT INTO events
               (event_date, month, day, date_range, badge,
                status_label, status_type, title, subtitle, description,
                venue, format, participants,
                register_url, register_label, brochure_url, deadline, is_active)
             VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)"
        );
        $stmt->execute([
            $eventDateVal, $month, $day, $dateRange, $badge,
            $statusLabel, $statusType, $title, $subtitle, $description,
            $venue, $format, $participants,
            $registerUrl, $registerLabel, $brochureUrl, $deadline, $isActive
        ]);
        echo json_encode(['success' => true, 'id' => (int)$pdo->lastInsertId(), 'action' => 'created']);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
}