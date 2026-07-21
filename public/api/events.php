<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');

require_once __DIR__ . '/../config.php';

$isAdmin = (($_SERVER['HTTP_X_ADMIN_PASSWORD'] ?? '') === ADMIN_PASSWORD);

try {
    $pdo = new PDO(
        "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    if ($isAdmin) {
        $sql =
            "SELECT id, month, day, date_range, badge, status_label, status_type,
                    title, subtitle, description, venue, format, participants,
                    register_url, register_label, brochure_url, deadline, event_date,
                    is_active
             FROM events
             ORDER BY COALESCE(event_date, '9999-12-31') ASC, id ASC";
    } else {
        $sql =
            "SELECT id, month, day, date_range, badge, status_label, status_type,
                    title, subtitle, description, venue, format, participants,
                    register_url, register_label, brochure_url, deadline, event_date,
                    is_active
             FROM events
             WHERE is_active = 1
               AND (event_date IS NULL OR event_date >= CURDATE())
             ORDER BY COALESCE(event_date, '9999-12-31') ASC, id ASC";
    }

    $stmt = $pdo->query($sql);
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    foreach ($rows as &$r) {
        $r['id']        = (int)$r['id'];
        $r['is_active'] = (int)$r['is_active'];
    }

    echo json_encode($rows);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error']);
}
