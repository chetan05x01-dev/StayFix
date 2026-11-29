<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../config/complaint-flags.php';
// Admin ne "Check Now"/"View All" dabaya -> ye complaints viewed mark ho jayengi,
// taaki wapas New/badge me na aayein (sirf nayi aayi complaints hi count ho).
if ($_SERVER['REQUEST_METHOD'] !== 'POST') sendJson(['message' => 'Method not allowed'], 405);

$d = jsonInput();
$ids = $d['ids'] ?? [];

$bulk = new MongoDB\Driver\BulkWrite;
if (!empty($ids) && is_array($ids)) {
    foreach ($ids as $id) {
        $o = oid($id);
        if ($o) $bulk->update(['_id' => $o], ['$set' => ['viewedByAdmin' => true]]);
    }
} else {
    // Koi id nahi di to saari unviewed complaints viewed mark karo
    $bulk->update(
        ['viewedByAdmin' => ['$ne' => true]],
        ['$set' => ['viewedByAdmin' => true, 'updatedAt' => new MongoDB\BSON\UTCDateTime()]],
        ['multi' => true]
    );
}
if ($bulk->count() > 0) $manager->executeBulkWrite("$DB_NAME.complaints", $bulk);

// Mark karne ke baad naya summary wapas karo (notifications.php jaisa hi)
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