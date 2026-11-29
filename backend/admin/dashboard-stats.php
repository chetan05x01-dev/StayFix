<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../config/complaint-flags.php';
// Converted from PHP admin/dashboard.php counts (purani keys same)
$total_students = countDocs($manager, $DB_NAME, 'users', ['role' => 'Student']);
$total_complaints = countDocs($manager, $DB_NAME, 'complaints', []);
$pending = countDocs($manager, $DB_NAME, 'complaints', ['status' => new MongoDB\BSON\Regex('^pending$', 'i')]);
$in_progress = countDocs($manager, $DB_NAME, 'complaints', ['status' => 'In Progress']);
$resolved = countDocs($manager, $DB_NAME, 'complaints', ['status' => 'Resolved']);

// Action-needed counts: andekhi (never viewed) + overdue (pending too long)
$new_complaints = 0;
$overdue = 0;
$all = findMany($manager, $DB_NAME, 'complaints', []);
foreach ($all as $c) {
    computeComplaintFlags($c);
    if ($c['isNew']) $new_complaints++;
    if ($c['isOverdue']) $overdue++;
}

sendJson([
    'total_students' => $total_students,
    'total_complaints' => $total_complaints,
    'pending' => $pending,
    'in_progress' => $in_progress,
    'resolved' => $resolved,
    'new_complaints' => $new_complaints,
    'overdue' => $overdue,
], 200);
