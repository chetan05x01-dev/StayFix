<?php
require_once __DIR__ . '/../config/db.php';
$studentId = $_GET['studentId'] ?? '';
if (!$studentId) sendJson(['error' => 'Missing studentId'], 400);
$oid = oid($studentId);
if (!$oid) sendJson(['error' => 'Invalid studentId'], 400);
$list = findMany($manager, $DB_NAME, 'complaints', ['studentId' => $oid], ['sort' => ['createdAt' => -1]]);
sendJson($list, 200);
