<?php
require_once __DIR__ . '/../config/db.php';
// Converted from PHP admin/manage_students.php
$search = trim($_GET['search'] ?? '');
$room = trim($_GET['room'] ?? '');
$students = findMany($manager, $DB_NAME, 'users', ['role' => 'Student'], ['sort' => ['createdAt' => -1]]);
$out = [];
foreach ($students as $s) {
    if ($search) {
        $hay = strtolower(($s['fullName'] ?? '') . ' ' . ($s['email'] ?? ''));
        if (strpos($hay, strtolower($search)) === false) continue;
    }
    if ($room) {
        if (stripos(($s['roomNumber'] ?? ''), $room) === false) continue;
    }
    $s['totalComplaints'] = 0;
    if (!empty($s['_id'])) {
        $o = oid($s['_id']);
        if ($o) $s['totalComplaints'] = countDocs($manager, $DB_NAME, 'complaints', ['studentId' => $o]);
    }
    unset($s['password']);
    $out[] = $s;
}
sendJson($out, 200);
