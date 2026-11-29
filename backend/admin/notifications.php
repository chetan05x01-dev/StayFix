<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../config/complaint-flags.php';
// Admin notifications: andekhi + pending + overdue complaints
$list = findMany($manager, $DB_NAME, 'complaints', [], ['sort' => ['createdAt' => -1], 'limit' => 200]);

$items = [];
$newCount = 0;
$overdueCount = 0;
$pendingCount = 0;
$actionCount = 0;
foreach ($list as $c) {
    computeComplaintFlags($c);
    if (!$c['needsAction']) continue;
    $sname = 'Student'; $semail = '';
    if (!empty($c['studentId'])) {
        $s = findOne($manager, $DB_NAME, 'users', ['_id' => oid($c['studentId'])]);
        if ($s) { $sname = $s['fullName']; $semail = $s['email']; }
    }
    $c['studentName'] = $sname;
    $c['studentEmail'] = $semail;
    if ($c['isNew']) $newCount++;
    if ($c['isOverdue']) $overdueCount++;
    if ($c['isPending']) $pendingCount++;
    $actionCount++;
    $items[] = $c;
}
sendJson([
    'newCount' => $newCount,
    'overdueCount' => $overdueCount,
    'pendingCount' => $pendingCount,
    'total' => $actionCount,
    'items' => array_slice($items, 0, 20),
], 200);