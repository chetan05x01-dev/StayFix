<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../config/complaint-flags.php';
$id = $_GET['id'] ?? '';
if (!$id) sendJson(['error' => 'Missing id'], 400);
// NOTE: details.php is for complaints, so lookup complaints collection
$c = findOne($manager, $DB_NAME, 'complaints', ['_id' => oid($id)]);
if (!$c) {
    // try complaintId like CMP-1234
    $c = findOne($manager, $DB_NAME, 'complaints', ['complaintId' => $id]);
}
if (!$c) sendJson(['error' => 'Complaint not found'], 404);
if (!empty($c['studentId'])) {
    $s = findOne($manager, $DB_NAME, 'users', ['_id' => oid($c['studentId'])]);
    if ($s) { $c['studentName'] = $s['fullName']; $c['studentEmail'] = $s['email']; }
}
computeComplaintFlags($c);
// Admin jab complaint kholta hai to wo "new/andekhi" nahi rah ti
if (($_GET['role'] ?? '') === 'admin' && !$c['viewedByAdmin']) {
    updateById($manager, $DB_NAME, 'complaints', $c['_id'], ['viewedByAdmin' => true]);
    $c['viewedByAdmin'] = true;
    $c['isNew'] = false;
    $c['needsAction'] = $c['isOverdue'];
}
sendJson($c, 200);
