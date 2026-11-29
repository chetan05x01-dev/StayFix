<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../config/complaint-flags.php';
// GET /complaints/all.php?search=&category=&status=&limit=
$search = trim($_GET['search'] ?? '');
$category = trim($_GET['category'] ?? '');
$status = trim($_GET['status'] ?? '');
$limit = (int)($_GET['limit'] ?? 0);

$filter = [];
if ($category) $filter['category'] = $category;
if ($status) $filter['status'] = $status;

$options = ['sort' => ['createdAt' => -1]];
if ($limit > 0) $options['limit'] = $limit;

$list = findMany($manager, $DB_NAME, 'complaints', $filter, $options);

// Enrich with student name (replaces MySQL JOIN) + search filter in PHP
$out = [];
foreach ($list as $c) {
    $sname = 'Student'; $semail = '';
    if (!empty($c['studentId'])) {
        $s = findOne($manager, $DB_NAME, 'users', ['_id' => oid($c['studentId'])]);
        if ($s) { $sname = $s['fullName']; $semail = $s['email']; }
    }
    $c['studentName'] = $sname;
    $c['studentEmail'] = $semail;
    computeComplaintFlags($c);
    if ($search) {
        $hay = strtolower(($c['title'] ?? '') . ' ' . $sname . ' ' . ($c['roomNumber'] ?? '') . ' ' . ($c['complaintId'] ?? ''));
        if (strpos($hay, strtolower($search)) === false) continue;
    }
    $out[] = $c;
}
sendJson($out, 200);
